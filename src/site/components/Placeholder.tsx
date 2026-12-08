type Props = {
  label: string;
  hint?: string;
  className?: string;
};

export function Placeholder({ label, hint, className = '' }: Props) {
  return (
    <div className={`pf-placeholder ${className}`} role="img" aria-label={`${label} placeholder`}>
      <span className="pf-placeholder__label">{label}</span>
      {hint && <span className="pf-placeholder__hint">{hint}</span>}
    </div>
  );
}

export function asset(path: string) {
  return `${import.meta.env.BASE_URL}${path}`;
}
