import { FaqDesktop } from "./FaqDesktop";
import { FaqMobile } from "./FaqMobile";
import { useFaq } from "./useFaq";

export function FaqPage() {
  const page = useFaq();
  const { isMobile, ...props } = page;
  return isMobile ? <FaqMobile {...props} /> : <FaqDesktop {...props} />;
}

export default FaqPage;
