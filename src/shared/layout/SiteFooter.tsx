import { Link } from "react-router-dom";
import type { ContactInfo, FooterColumn } from "../types/site";
import "./SiteFooter.css";

const PAYMENT_METHODS = [
  { id: "visa", label: "Visa", src: "/payment/visa.avif" },
  { id: "mastercard", label: "Mastercard", src: "/payment/mastercard.avif" },
  { id: "amex", label: "American Express", src: "/payment/american-express.avif" },
  { id: "discover", label: "Discover", src: "/payment/discover.avif" },
  { id: "diners", label: "Diners Club", src: "/payment/diners.avif" },
  { id: "unionpay", label: "China UnionPay", src: "/payment/china-union-pay.avif" },
] as const;

type SiteFooterProps = {
  columns: FooterColumn[];
  contact: ContactInfo;
  contactTitle: string;
  officeLabel: string;
  warehouseLabel: string;
  paymentsAria: string;
  rights: string;
};

export function SiteFooter({
  columns,
  contact,
  contactTitle,
  officeLabel,
  warehouseLabel,
  paymentsAria,
  rights,
}: SiteFooterProps) {
  return (
    <footer className="site-footer">
      <div className="site-footer__grid">
        {columns.map((column) => (
          <div key={column.title}>
            <h3>{column.title}</h3>
            <ul>
              {column.links.map((link) => (
                <li key={link.id}>
                  <Link to={link.path}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h3>{contactTitle}</h3>
          <p className="site-footer__company">{contact.company}</p>
          <p>
            <strong>{officeLabel}</strong>
            <br />
            {contact.officeAddress}
          </p>
          <p>
            <strong>{warehouseLabel}</strong>
            <br />
            {contact.warehouseAddress}
          </p>
          <ul className="site-footer__contact-list">
            <li>{contact.phone}</li>
            <li>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </li>
            <li>WhatsApp {contact.whatsapp}</li>
            <li>{contact.instagram}</li>
          </ul>
        </div>
      </div>

      <div className="site-footer__bottom">
        <div className="site-footer__payments" aria-label={paymentsAria}>
          {PAYMENT_METHODS.map((method) => (
            <img
              key={method.id}
              className="site-footer__payment"
              src={method.src}
              alt={method.label}
              loading="lazy"
            />
          ))}
        </div>
        <p>
          © {new Date().getFullYear()} Adichem. {rights} · {contact.company}
        </p>
      </div>
    </footer>
  );
}
