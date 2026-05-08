import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router-dom';
import { FadeInWhenVisible } from '../components/shared/Animations';
import { CheckCircle, Circle, Clock, Truck, Scissors, ShieldCheck, Package, Calendar } from 'lucide-react';

const STATUS_STEPS = [
  { key: 'consultation_booked', icon: Calendar, color: 'text-blue-500' },
  { key: 'payment_pending', icon: Clock, color: 'text-yellow-500' },
  { key: 'pickup_scheduled', icon: Package, color: 'text-orange-500' },
  { key: 'stitching_in_progress', icon: Scissors, color: 'text-purple-500' },
  { key: 'quality_check', icon: ShieldCheck, color: 'text-indigo-500' },
  { key: 'delivery_dispatched', icon: Truck, color: 'text-blue-600' },
  { key: 'delivered', icon: CheckCircle, color: 'text-green-500' },
];

// Demo data
const demoOrder = {
  id: 'SS-2024-001',
  serviceType: 'Bridal Blouse',
  status: 'stitching_in_progress',
  createdAt: '2024-01-15',
  estimatedDelivery: '2024-02-01',
  totalAmount: 8500,
  statusHistory: [
    { status: 'consultation_booked', date: '2024-01-15', note: 'Consultation booked for bridal blouse' },
    { status: 'payment_pending', date: '2024-01-16', note: 'Quote generated - ₹8,500' },
    { status: 'pickup_scheduled', date: '2024-01-17', note: 'Fabric pickup scheduled' },
    { status: 'stitching_in_progress', date: '2024-01-20', note: 'Assigned to master tailor. Work in progress.' },
  ],
};

export default function OrderTrackingPage() {
  const { t } = useTranslation();
  const { id } = useParams();
  const order = demoOrder;
  const currentIdx = STATUS_STEPS.findIndex((s) => s.key === order.status);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen pt-24 pb-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInWhenVisible>
          <div className="text-center mb-10">
            <p className="text-sm font-semibold tracking-[0.2em] uppercase text-gold mb-3">Order #{order.id}</p>
            <h1 className="font-serif text-3xl font-bold" style={{ color: 'var(--text-primary)' }}>{t('order.track')}</h1>
          </div>
        </FadeInWhenVisible>

        {/* Order Info Card */}
        <div className="p-6 rounded-2xl border mb-8 glass" style={{ borderColor: 'var(--border-color)' }}>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            {[
              ['Service', order.serviceType],
              ['Order Date', order.createdAt],
              ['Est. Delivery', order.estimatedDelivery],
              ['Total', `₹${order.totalAmount.toLocaleString()}`],
            ].map(([label, value]) => (
              <div key={label}>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{label}</p>
                <p className="text-sm font-semibold mt-1" style={{ color: 'var(--text-primary)' }}>{value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div className="relative">
          {STATUS_STEPS.map((step, i) => {
            const Icon = step.icon;
            const isCompleted = i <= currentIdx;
            const isCurrent = i === currentIdx;
            const historyItem = order.statusHistory.find((h) => h.status === step.key);

            return (
              <motion.div key={step.key}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-4 mb-1 last:mb-0"
              >
                {/* Timeline line + dot */}
                <div className="flex flex-col items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
                    isCurrent ? 'border-gold bg-gold/10 shadow-lg shadow-gold/20 animate-pulse' :
                    isCompleted ? 'border-green-500 bg-green-500/10' : 'border-gray-300 dark:border-gray-600'
                  }`}>
                    <Icon size={18} className={isCompleted ? (isCurrent ? 'text-gold' : 'text-green-500') : 'text-gray-400'} />
                  </div>
                  {i < STATUS_STEPS.length - 1 && (
                    <div className={`w-0.5 h-16 ${isCompleted ? 'bg-green-500' : ''}`}
                      style={!isCompleted ? { backgroundColor: 'var(--border-color)' } : {}} />
                  )}
                </div>

                {/* Content */}
                <div className={`pb-8 ${isCurrent ? 'pt-0' : ''}`}>
                  <p className={`text-sm font-semibold ${isCurrent ? 'text-gold' : ''}`}
                    style={!isCurrent ? { color: isCompleted ? 'var(--text-primary)' : 'var(--text-muted)' } : {}}>
                    {t(`order.${step.key}`)}
                  </p>
                  {historyItem && (
                    <>
                      <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>{historyItem.date}</p>
                      <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>{historyItem.note}</p>
                    </>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
