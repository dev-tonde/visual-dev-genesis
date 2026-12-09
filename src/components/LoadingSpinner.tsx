const LoadingSpinner = ({
  className = '',
  label = 'Loading page…',
  size = 'md',
}: {
  className?: string;
  label?: string;
  size?: 'sm' | 'md' | 'lg';
}) => {
  const sizeClass = size === 'sm' ? 'size-4' : size === 'lg' ? 'size-12' : 'size-8';

  return (
    <div role="status" className={`flex items-center justify-center gap-3 ${className}`}>
      <span
        aria-hidden="true"
        className={`rounded-full border-2 border-primary/30 border-t-primary motion-safe:animate-spin ${sizeClass}`}
      />
      <span>{label}</span>
    </div>
  );
};

export default LoadingSpinner;
