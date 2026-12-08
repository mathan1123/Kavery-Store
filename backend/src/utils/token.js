import jwt from 'jsonwebtoken';

export const createToken = (user) =>
  jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET || 'kavery_dev_secret_change_in_prod', {
    expiresIn: '7d'
  });

export const publicUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  phone: user.phone || '',
  address: user.address || '',
  city: user.city || '',
  pincode: user.pincode || '',
  status: user.status || 'active',
  createdAt: user.createdAt
});
