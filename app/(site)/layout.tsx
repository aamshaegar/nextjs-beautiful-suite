import SiteNavbar from "@/components/site/site-navbar";

// Header + main column for every page of the site (not for the bare /preview pages)
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteNavbar />
      <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-12">{children}</main>
    </>
  );
}
