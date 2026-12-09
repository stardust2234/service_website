import type { ReactNode } from "react";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import PageMetadata from "@/components/PageMetadata";

type SiteLayoutProps = {
  title: string;
  description: string;
  path: string;
  children: ReactNode;
  footer?: ReactNode;
  robots?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
};

const SiteLayout = ({
  title,
  description,
  path,
  children,
  footer,
  ...metadata
}: SiteLayoutProps) => (
  <div className="min-h-screen bg-background">
    <PageMetadata title={title} description={description} path={path} {...metadata} />
    <Navbar />
    {children}
    {footer ?? <Footer />}
  </div>
);

export default SiteLayout;
