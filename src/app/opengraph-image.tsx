import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = "Deekshith J, full-stack and AI developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(<div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", height: "100%", background: "#f3f0e5", color: "#161e32", padding: 82 }}>
    <div style={{ display: "flex", flexDirection: "column" }}>
      <div style={{ color: "#233e9c", fontSize: 24, paddingBottom: 34 }}>Full-stack &amp; AI developer</div>
      <div style={{ fontSize: 105, fontWeight: 700, letterSpacing: -8, lineHeight: 1 }}>{site.name + "."}</div>
    </div>
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 244, height: 244, background: "#233e9c", color: "#efd37c", fontSize: 180, fontWeight: 700 }}>D</div>
  </div>, size);
}
