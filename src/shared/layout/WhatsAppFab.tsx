import "./WhatsAppFab.css";

type WhatsAppFabProps = {
  href: string | null;
  label: string;
  onClick: () => void;
};

/** Sembunyi jika CMS menonaktifkan / belum siap (Vialdi parity). */
export function WhatsAppFab({ href, label, onClick }: WhatsAppFabProps) {
  if (!href) return null;

  return (
    <a
      className="whatsapp-fab"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      onClick={onClick}
    >
      <img src="/whatsapp-logo.png" alt="" className="whatsapp-fab__icon" width={68} height={68} />
    </a>
  );
}
