import type { Metadata } from "next";

export const metadata: Metadata = { title: "EverAfter Films" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
