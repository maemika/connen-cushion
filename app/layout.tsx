import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./safety.css";
export const metadata: Metadata = { title: "こ〜ねんくっしょん", description: "更年期の症状や気持ちをChatGPTに相談するためのプロンプトを作ります。" };
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#f7eee8" };
export default function RootLayout({ children }: { children: React.ReactNode }) { return <html lang="ja"><body>{children}</body></html>; }
