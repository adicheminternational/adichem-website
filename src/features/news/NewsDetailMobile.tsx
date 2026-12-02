import { NewsDetailDesktop } from "./NewsDetailDesktop";
import type { NewsDetailViewProps } from "./types";

export function NewsDetailMobile(props: NewsDetailViewProps) {
  return <NewsDetailDesktop {...props} />;
}
