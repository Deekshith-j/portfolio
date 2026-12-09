import { site } from "@/data/site";
import { shareImageSize, socialImage } from "@/lib/social-image";

export const alt = "Deekshith J, full-stack and AI developer";
export const size = shareImageSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return socialImage(`${site.name}.`, site.role);
}
