import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from './models/User.js';
import Category from './models/Category.js';
import Product from './models/Product.js';
import HomeBanner from './models/HomeBanner.js';
import { connectDB } from './config/db.js';
import { defaultBanners, defaultCategories, defaultProducts, defaultSpotlightBanners } from '../../frontend/src/data/catalog.ts';
import { removeLegacyOrderIndex } from './utils/removeLegacyOrderIndex.js';

await connectDB();

try {
  await removeLegacyOrderIndex();

  // Drop stale unique slug index on products if left over from an earlier schema
  try {
    await Product.collection.dropIndex('slug_1');
  } catch {
    // index does not exist
  }

  // Remove legacy Prism categories & products if present
  const legacyCategorySlugs = ['fashion', 'electronics', 'beauty', 'home', 'grocery', 'accessories'];
  await Category.deleteMany({ slug: { $in: legacyCategorySlugs } });
  await Product.deleteMany({ category: { $in: legacyCategorySlugs } });

  // Remove earlier grouped seed product names so each PDF item is stored individually
  const groupedNames = [
    'Sorghum (Cholam) & Paddy (Nel)',
    'Karuppu Kavuni & Mappillai Samba',
    'Urad Dal (Ulundhu)',
    'Red & White Aval (Poha)',
    'Maida & Rava (Sooji)',
    'Pure Cane Jaggery (Vellam)',
    'Appalam & Crystal Salt',
    'Black Pepper & Fenugreek',
    'Dry Chilli & Cardamom',
    'Idli Powder, Fish Masala & Pickles',
    'Cashew & Raisins',
    'Groundnut Oil Cake (Kadalai Punnakku)',
    'Sesame, Coconut & Cottonseed Cake / Bran',
    'Lysol & Harpic Home Cleaners',
    'Wire, Nails, Tape & Pipe Reel'
  ];
  await Product.deleteMany({ name: { $in: groupedNames } });

  // Admin account (strong password policy)
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (!adminEmail || !adminPassword) {
    throw new Error('ADMIN_EMAIL and ADMIN_PASSWORD must be set in the backend environment');
  }
  if (adminPassword.length < 12) {
    throw new Error('ADMIN_PASSWORD must be at least 12 characters');
  }

  await User.updateOne(
    { email: adminEmail },
    {
      $setOnInsert: {
        name: process.env.ADMIN_NAME || 'Kavery Store Staff',
        email: adminEmail
      },
      $set: {
        password: await bcrypt.hash(adminPassword, 12),
        role: 'admin',
        status: 'active'
      }
    },
    { upsert: true }
  );

  // Demo customer account
  const demoEmail = (process.env.DEMO_EMAIL || 'customer@kaverystores.in').toLowerCase();
  const demoPassword = process.env.DEMO_PASSWORD || 'KaveryUser2026';
  await User.updateOne(
    { email: demoEmail },
    {
      $setOnInsert: {
        name: 'Karthik Rajan',
        email: demoEmail,
        phone: '9876543210',
        address: 'Main Road, Vangal (PO), near Checkpost',
        city: 'Karur',
        pincode: '639116',
        role: 'customer'
      },
      $set: {
        password: await bcrypt.hash(demoPassword, 12),
        status: 'active'
      }
    },
    { upsert: true }
  );

  // Upsert the 8 Kavery Stores categories
  for (const cat of defaultCategories) {
    await Category.updateOne(
      { slug: cat.slug },
      {
        $set: {
          name: cat.name,
          slug: cat.slug,
          description: cat.description,
          image: cat.image,
          accentColor: cat.accentColor,
          order: cat.order,
          active: cat.active,
          featured: cat.featured
        }
      },
      { upsert: true }
    );
  }

  // Upsert all individual representative products from the proposal document
  for (const prod of defaultProducts) {
    await Product.updateOne(
      { name: prod.name, category: prod.category },
      {
        $set: {
          name: prod.name,
          category: prod.category,
          description: prod.description,
          unitNote: prod.unitNote || '',
          image: prod.image,
          variants: prod.variants,
          price: prod.price,
          published: prod.published,
          featured: prod.featured
        }
      },
      { upsert: true }
    );
  }

  // Include 2 unpublished stock-report entries (₹0.00 and zero quantity) so admin sees the rule in action
  const unpublishedEntries = [
    {
      name: 'Cottonseed Cake (Pending Rate Confirmation)',
      category: 'animal-feed-oil-cakes-bran',
      description: 'Stock summary entry awaiting confirmed selling rate before publishing.',
      unitNote: 'Pending rate',
      image: '/images/products/coconut-sesame-cake.svg',
      variants: [{ label: '1 kg', price: 0, stock: 20 }],
      price: 0,
      published: false,
      featured: false
    },
    {
      name: 'Special Seed Variety Lot (Zero Stock)',
      category: 'grains-millets-seeds',
      description: 'Stock summary entry currently at zero quantity — kept unpublished until restocked.',
      unitNote: 'Out of stock',
      image: '/images/products/maize-makka-cholam.svg',
      variants: [{ label: '1 kg', price: 95, stock: 0 }],
      price: 95,
      published: false,
      featured: false
    }
  ];

  for (const item of unpublishedEntries) {
    await Product.updateOne(
      { name: item.name, category: item.category },
      { $setOnInsert: item },
      { upsert: true }
    );
  }

  // Homepage hero banners
  if ((await HomeBanner.countDocuments({ placement: { $ne: 'spotlight' } })) === 0) {
    for (const banner of defaultBanners) {
      await HomeBanner.create({
        placement: 'hero',
        title: banner.title,
        subtitle: banner.subtitle,
        badge: banner.badge,
        image: banner.image,
        link: banner.link,
        ctaLabel: banner.ctaLabel,
        order: banner.order,
        active: banner.active
      });
    }
  }

  // Homepage category spotlight banners
  if ((await HomeBanner.countDocuments({ placement: 'spotlight' })) === 0) {
    for (const banner of defaultSpotlightBanners) {
      await HomeBanner.create({
        placement: 'spotlight',
        theme: banner.theme || 'green',
        title: banner.title,
        subtitle: banner.subtitle,
        badge: banner.badge || '',
        image: banner.image,
        link: banner.link,
        ctaLabel: banner.ctaLabel,
        order: banner.order,
        active: banner.active
      });
    }
  }

  const totalDbProducts = await Product.countDocuments();
  console.log(`Kavery Stores seed complete. Total products in DB: ${totalDbProducts}`);
} finally {
  await mongoose.disconnect();
}
