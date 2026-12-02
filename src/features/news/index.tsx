import { NewsDetailDesktop } from "./NewsDetailDesktop";
import { NewsDetailMobile } from "./NewsDetailMobile";
import { NewsListDesktop } from "./NewsListDesktop";
import { NewsListMobile } from "./NewsListMobile";
import { useNewsDetail } from "./useNewsDetail";
import { useNewsList } from "./useNewsList";

export function NewsPage() {
  const page = useNewsList();
  const { isMobile, ...props } = page;
  return isMobile ? <NewsListMobile {...props} /> : <NewsListDesktop {...props} />;
}

export function NewsDetailPage() {
  const page = useNewsDetail();
  const { isMobile, ...props } = page;
  return isMobile ? <NewsDetailMobile {...props} /> : <NewsDetailDesktop {...props} />;
}

export default NewsPage;
