import { useState } from 'react';
import axios from 'axios';

const api = axios.create({ baseURL: '/api', withCredentials: true });

// Load Razorpay script dynamically
const loadRazorpayScript = () => {
  return new Promise((resolve) => {
    if (window.Razorpay) return resolve(true);
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

export const initiatePayment = async ({ orderId, amount, type = 'full', user, onSuccess, onError }) => {
  const loaded = await loadRazorpayScript();
  if (!loaded) {
    alert('Razorpay SDK failed to load. Check your internet connection.');
    return;
  }

  try {
    const { data } = await api.post('/payments/create-order', { orderId, amount, type });

    const options = {
      key: data.key,
      amount: data.amount,
      currency: data.currency,
      name: 'Sui-Suto by Chandrima',
      description: `${type.charAt(0).toUpperCase() + type.slice(1)} Payment`,
      order_id: data.razorpayOrderId,
      handler: async (response) => {
        try {
          const verifyRes = await api.post('/payments/verify', {
            razorpayOrderId: response.razorpay_order_id,
            razorpayPaymentId: response.razorpay_payment_id,
            razorpaySignature: response.razorpay_signature,
            paymentId: data.paymentId,
          });
          onSuccess?.(verifyRes.data);
        } catch (err) {
          onError?.('Payment verification failed');
        }
      },
      prefill: {
        name: user?.name || '',
        email: user?.email || '',
        contact: user?.mobile || '',
      },
      theme: {
        color: '#800020',
      },
      modal: {
        ondismiss: () => {
          onError?.('Payment cancelled');
        },
      },
    };

    const razorpay = new window.Razorpay(options);
    razorpay.open();
  } catch (err) {
    onError?.(err.response?.data?.message || 'Failed to initiate payment');
  }
};

export default function PaymentButton({ orderId, amount, type = 'full', user, className = '' }) {
  const [loading, setLoading] = useState(false);

  const handlePay = async () => {
    setLoading(true);
    await initiatePayment({
      orderId,
      amount,
      type,
      user,
      onSuccess: (data) => {
        alert('Payment successful! ✅');
        setLoading(false);
      },
      onError: (msg) => {
        alert(msg || 'Payment failed');
        setLoading(false);
      },
    });
  };

  return (
    <button onClick={handlePay} disabled={loading}
      className={`px-6 py-2.5 rounded-xl bg-gradient-to-r from-gold to-gold-light text-black text-sm font-bold shadow-lg hover:shadow-gold/30 hover:scale-[1.02] transition-all disabled:opacity-50 ${className}`}>
      {loading ? 'Processing...' : `Pay ₹${amount.toLocaleString()}`}
    </button>
  );
}
