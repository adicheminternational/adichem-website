import { ClientsDesktop } from "./ClientsDesktop";
import { ClientsMobile } from "./ClientsMobile";
import { useClients } from "./useClients";

export function ClientsPage() {
  const page = useClients();
  const { isMobile, ...props } = page;
  return isMobile ? <ClientsMobile {...props} /> : <ClientsDesktop {...props} />;
}

export default ClientsPage;
