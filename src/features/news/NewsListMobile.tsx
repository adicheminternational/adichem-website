import { NewsListDesktop } from "./NewsListDesktop";
import type { NewsListViewProps } from "./types";

export function NewsListMobile(props: NewsListViewProps) {
  return <NewsListDesktop {...props} />;
}
