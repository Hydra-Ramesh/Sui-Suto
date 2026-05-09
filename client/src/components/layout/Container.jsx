export default function Container({ children, className = '' }) {
  return (
    <div
      className={className}
      style={{
        width: 'min(100%, 1280px)',
        marginInline: 'auto',
        paddingInline: 'clamp(1.5rem, 4vw, 3rem)',
        boxSizing: 'border-box',
      }}
    >
      {children}
    </div>
  );
}
