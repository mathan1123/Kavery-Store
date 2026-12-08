# Kavery Stores — E-Commerce Website

Responsive e-commerce storefront and store administration dashboard built for **Kavery Stores**, Vangal (PO), near Checkpost, Manmangalam (TK), Karur (DT) - 639116.

## Included Scope

### Catalogue Categories
1. Grains, millets & seeds
2. Rice, pulses & poha
3. Flours & staples
4. Spices, masalas & condiments
5. Dry fruits & grocery essentials
6. Animal feed, oil cakes & bran
7. Household, cleaning & pooja
8. Hardware & electrical (selected)

### Customer Features
- Mobile-first storefront with homepage banners, featured categories and featured products
- Pack / unit variations (`50 g`, `100 g`, `250 g`, `500 g`, `1 kg`, `2 kg`, `5 kg` and unit packs where applicable)
- Items priced at `₹0.00` or zero quantity are not automatically published as available for sale
- Keyword search, category browsing and basic filters (pack size, in-stock, price sort)
- Shopping cart, shipping/customer address form, **Cash on Delivery** and **Online Payment** gateway flow, and Order ID confirmation
- Customer signup/login, basic account details and order history
- WhatsApp contact shortcut and informational/policy pages (About, Contact, Terms, Privacy, Shipping & Returns)
- Basic on-page SEO (titles, meta descriptions, clean URLs, `sitemap.xml`)

### Store Administration
- **Product & category management**: Add/edit/delete products, categories, images, descriptions, prices and pack variations
- **Inventory controls**: Manual stock quantity and availability updates; out-of-stock status
- **Order operations**: View orders, customer details, payment method and update order status
- **Customer management**: View registered customers and basic purchase history
- **Content & offers**: Update selected homepage banners and featured products
- **Reports & access**: Basic sales/order summaries and role-limited admin login

## Running Locally

### 1. Backend (`/backend`)
```bash
cd backend
npm install
npm run seed
npm run dev
```

### 2. Frontend (`/frontend`)
```bash
cd frontend
npm install
npm run dev
```
