export default function Card({ children, className = '' }) {
  return (
    <div className={`rounded-[28px] border border-white/10 bg-white/5 backdrop-blur-xl p-6 ${className}`}>
      {children}
    </div>
  );
}
