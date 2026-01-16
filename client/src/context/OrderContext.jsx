import api from '../services/api';

export const createOrder = async (orderData) => {
  try {
    const res = await api.post('/orders', orderData);
    return res.data;
  } catch (err) {
    console.error("Помилка при створенні замовлення:", err);
    throw err;
  }
};