import { AboutDesktop } from "./AboutDesktop";
import { AboutMobile } from "./AboutMobile";
import { useAbout } from "./useAbout";

export function AboutPage() {
  const page = useAbout();
  const { isMobile, ...props } = page;
  return isMobile ? <AboutMobile {...props} /> : <AboutDesktop {...props} />;
}

export default AboutPage;
