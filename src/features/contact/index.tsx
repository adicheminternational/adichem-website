import { ContactDesktop } from "./ContactDesktop";
import { ContactMobile } from "./ContactMobile";
import { useContact } from "./useContact";

export function ContactPage() {
  const page = useContact();
  const { isMobile, ...props } = page;
  return isMobile ? <ContactMobile {...props} /> : <ContactDesktop {...props} />;
}

export default ContactPage;
