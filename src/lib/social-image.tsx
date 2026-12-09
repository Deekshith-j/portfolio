import { ImageResponse } from "next/og";

export const shareImageSize = { width: 1200, height: 630 };

export function socialImage(title: string, label: string) {
  return new ImageResponse(<div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", height: "100%", background: "#f3f0e5", color: "#161e32", padding: 82 }}>
    <div style={{ display: "flex", flexDirection: "column", width: 740 }}>
      <div style={{ color: "#233e9c", fontSize: 24, paddingBottom: 30 }}>{label}</div>
      <div style={{ fontSize: title.length > 22 ? 64 : 97, fontWeight: 700, letterSpacing: -4, lineHeight: 1.02 }}>{title}</div>
    </div>
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 215, height: 215, background: "#233e9c", color: "#efd37c", fontSize: 153, fontWeight: 700 }}>D</div>
  </div>, shareImageSize);
}
