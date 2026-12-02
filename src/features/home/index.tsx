import { HomeDesktop } from "./HomeDesktop";
import { HomeMobile } from "./HomeMobile";
import { useHome } from "./useHome";

export function HomePage() {
  const home = useHome();
  const { isMobile, ...props } = home;
  return isMobile ? <HomeMobile {...props} /> : <HomeDesktop {...props} />;
}

export default HomePage;
