import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { FadeInWhenVisible } from '../components/shared/Animations';
import { Calendar, Upload, Video, Truck, FileText, ChevronRight, ChevronLeft, Check, Camera, Scissors, Shirt, Heart, Wrench, Gem } from 'lucide-react';

const SERVICE_TYPES = [
  { key: 'blouse', label: 'Custom Blouse', icon: Scissors, price: '₹500 - ₹5,000' },
  { key: 'kurti', label: 'Designer Kurti', icon: Shirt, price: '₹800 - ₹8,000' },
  { key: 'bridal', label: 'Bridal Collection', icon: Heart, price: '₹3,000 - ₹25,000' },
  { key: 'alteration', label: 'Alterations', icon: Wrench, price: '₹200 - ₹1,500' },
  { key: 'lehenga', label: 'Lehenga Blouse', icon: Gem, price: '₹2,000 - ₹15,000' },
];

const TIME_SLOTS = ['10:00 AM', '11:00 AM', '12:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'];

export default function BookingPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    serviceType: '', date: '', timeSlot: '', isVideoConsultation: false,
    pickupRequested: false, notes: '', images: [],
  });

  const steps = [
    { title: 'Choose Service', icon: FileText },
    { title: 'Upload Images', icon: Upload },
    { title: 'Select Date & Time', icon: Calendar },
    { title: 'Options', icon: Video },
    { title: 'Confirm', icon: Check },
  ];

  const handleSubmit = async () => {
    // TODO: API call to book consultation
    alert('Consultation booked! (API integration coming in Phase 2)');
    navigate('/dashboard');
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="sui-workspace-page min-h-screen pt-32 pb-16 relative">
      <div className="sui-workspace-inner sui-booking-inner max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInWhenVisible>
          <div className="text-center mb-10">
            <p className="text-sm font-semibold tracking-[0.2em] uppercase text-gold mb-3">{t('booking.book_now', { defaultValue: 'Book Now' })}</p>
            <h1 className="sui-workspace-title font-serif text-3xl sm:text-4xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>{t('nav.booking')}</h1>
          </div>
        </FadeInWhenVisible>

        {/* Step Indicator */}
        <div className="flex items-center justify-center gap-1.5 sm:gap-2 mb-10 overflow-x-auto pb-2">
          {steps.map((s, i) => (
            <div key={s.title} className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              <div className={`h-8 w-8 sm:h-9 sm:w-9 rounded-full flex items-center justify-center text-xs sm:text-sm font-bold transition-all ${
                i <= step ? 'bg-gradient-to-br from-maroon to-gold text-white shadow-lg' : 'border'
              }`} style={i > step ? { borderColor: 'var(--text-secondary)', color: 'var(--text-secondary)' } : {}}>
                {i < step ? <Check size={16} /> : i + 1}
              </div>
              {i < steps.length - 1 && <div className={`h-0.5 w-4 sm:w-8 rounded ${i < step ? 'bg-gold' : ''}`} style={i >= step ? { backgroundColor: 'var(--border-color)' } : {}} />}
            </div>
          ))}
        </div>

        {/* Form Card */}
        <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }}
          className="sui-workspace-card p-6 sm:p-8 rounded-2xl border glass" style={{ borderColor: 'var(--border-color)' }}>

          <h2 className="font-serif text-xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>
            {steps[step].title}
          </h2>

          {/* Step 0: Service */}
          {step === 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SERVICE_TYPES.map((svc) => {
                const Icon = svc.icon;
                return (
                <button key={svc.key} onClick={() => setForm({ ...form, serviceType: svc.key })}
                  className={`p-4 rounded-lg border text-left transition-all hover:shadow-md ${
                    form.serviceType === svc.key ? 'border-gold bg-gold/10 shadow-lg' : ''
                  }`} style={{ borderColor: form.serviceType === svc.key ? '#D4AF37' : 'var(--border-color)', backgroundColor: form.serviceType === svc.key ? undefined : 'var(--bg-secondary)' }}>
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-gold/10 text-gold">
                    <Icon size={20} />
                  </span>
                  <p className="font-semibold mt-2 text-sm" style={{ color: 'var(--text-primary)' }}>{svc.label}</p>
                  <p className="text-xs mt-1 text-gold">{svc.price}</p>
                </button>
                );
              })}
            </div>
          )}

          {/* Step 1: Images */}
          {step === 1 && (
            <div className="text-center py-10">
              <div className="w-24 h-24 mx-auto rounded-lg border-2 border-dashed flex items-center justify-center mb-4"
                style={{ borderColor: 'var(--border-color)' }}>
                <Camera size={32} className="text-gold/50" />
              </div>
              <p className="text-sm mb-2" style={{ color: 'var(--text-secondary)' }}>Upload reference images (optional)</p>
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Drag & drop or click to upload. Max 5 images.</p>
              <button className="mt-4 px-6 py-2 rounded-lg border text-sm font-medium hover:bg-maroon/10 transition-all"
                style={{ borderColor: 'var(--border-color)', color: 'var(--text-secondary)' }}>
                Choose Files
              </button>
            </div>
          )}

          {/* Step 2: Date & Time */}
          {step === 2 && (
            <div className="space-y-6">
              <div>
                <label className="block text-xs font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>Select Date</label>
                <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full px-4 py-3 rounded-lg border text-sm outline-none focus:ring-2 focus:ring-gold/30"
                  style={{ backgroundColor: 'var(--bg-tertiary)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }} />
              </div>
              <div>
                <label className="block text-xs font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>Select Time Slot</label>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                  {TIME_SLOTS.map((slot) => (
                    <button key={slot} onClick={() => setForm({ ...form, timeSlot: slot })}
                      className={`py-2.5 rounded-lg border text-sm font-medium transition-all ${
                        form.timeSlot === slot ? 'border-gold bg-gold/10 text-gold' : 'hover:bg-maroon/5'
                      }`} style={{ borderColor: form.timeSlot === slot ? '#D4AF37' : 'var(--border-color)', color: form.timeSlot !== slot ? 'var(--text-secondary)' : undefined }}>
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Options */}
          {step === 3 && (
            <div className="space-y-4">
              <label className="flex items-center justify-between gap-4 p-4 rounded-lg border cursor-pointer hover:bg-maroon/5 transition-all"
                style={{ borderColor: 'var(--border-color)' }}>
                <div className="flex items-center gap-3">
                  <Video size={20} className="text-gold" />
                  <div>
                    <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>Video Consultation</p>
                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Get a Jitsi Meet link for face-to-face discussion</p>
                  </div>
                </div>
                <input type="checkbox" checked={form.isVideoConsultation} onChange={(e) => setForm({ ...form, isVideoConsultation: e.target.checked })}
                  className="w-5 h-5 rounded accent-[#D4AF37]" />
              </label>
              <label className="flex items-center justify-between gap-4 p-4 rounded-lg border cursor-pointer hover:bg-maroon/5 transition-all"
                style={{ borderColor: 'var(--border-color)' }}>
                <div className="flex items-center gap-3">
                  <Truck size={20} className="text-gold" />
                  <div>
                    <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>Pickup & Delivery</p>
                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>We pick up your fabric and deliver the finished outfit</p>
                  </div>
                </div>
                <input type="checkbox" checked={form.pickupRequested} onChange={(e) => setForm({ ...form, pickupRequested: e.target.checked })}
                  className="w-5 h-5 rounded accent-[#D4AF37]" />
              </label>
              <div>
                <label className="block text-xs font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>Additional Notes</label>
                <textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} rows={3}
                  placeholder="Any specific requirements, fabric details, or design references..."
                  className="w-full px-4 py-3 rounded-lg border text-sm outline-none focus:ring-2 focus:ring-gold/30 resize-none"
                  style={{ backgroundColor: 'var(--bg-tertiary)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }} />
              </div>
            </div>
          )}

          {/* Step 4: Confirm */}
          {step === 4 && (
            <div className="space-y-4">
              <div className="p-4 rounded-lg" style={{ backgroundColor: 'var(--bg-tertiary)' }}>
                {[
                  ['Service', SERVICE_TYPES.find((s) => s.key === form.serviceType)?.label || '-'],
                  ['Date', form.date || '-'],
                  ['Time', form.timeSlot || '-'],
                  ['Video Call', form.isVideoConsultation ? 'Yes (Jitsi Meet)' : 'No'],
                  ['Pickup & Delivery', form.pickupRequested ? 'Yes' : 'No'],
                ].map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-4 py-2 border-b last:border-0" style={{ borderColor: 'var(--border-color)' }}>
                    <span className="text-sm" style={{ color: 'var(--text-muted)' }}>{label}</span>
                    <span className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{value}</span>
                  </div>
                ))}
              </div>
              {form.notes && (
                <div className="p-4 rounded-lg" style={{ backgroundColor: 'var(--bg-tertiary)' }}>
                  <p className="text-xs font-medium mb-1" style={{ color: 'var(--text-muted)' }}>Notes</p>
                  <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{form.notes}</p>
                </div>
              )}
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between gap-3 mt-8">
            <button onClick={() => setStep(Math.max(0, step - 1))} disabled={step === 0}
              className="flex min-h-11 items-center gap-1 px-4 sm:px-5 rounded-lg border text-sm font-medium transition-all hover:bg-maroon/10 disabled:opacity-30"
              style={{ borderColor: 'var(--border-color)', color: 'var(--text-secondary)' }}>
              <ChevronLeft size={16} /> {t('common.previous')}
            </button>
            {step < 4 ? (
              <button onClick={() => setStep(Math.min(4, step + 1))}
                className="flex min-h-11 items-center gap-1 px-4 sm:px-5 rounded-lg bg-gradient-to-r from-maroon to-maroon-light text-white text-sm font-semibold shadow-lg hover:shadow-maroon/30 hover:scale-[1.02] transition-all">
                {t('common.next')} <ChevronRight size={16} />
              </button>
            ) : (
              <button onClick={handleSubmit}
                className="flex min-h-11 items-center gap-1 px-5 sm:px-6 rounded-lg bg-gradient-to-r from-gold to-gold-light text-black text-sm font-bold shadow-lg hover:shadow-gold/30 hover:scale-[1.02] transition-all">
                <Check size={16} /> {t('common.confirm')}
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
