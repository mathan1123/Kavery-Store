import Order from '../models/Order.js';

export async function removeLegacyOrderIndex() {
  try {
    await Order.collection.dropIndex('orderNo_1');
  } catch (error) {
    if (error?.code === 26 || error?.code === 27) return;
    throw error;
  }
}
