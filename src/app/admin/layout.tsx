import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin | Touchpoint Cleaning Hub",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return <div className="min-h-dvh bg-mint text-foreground">{children}</div>;
}
