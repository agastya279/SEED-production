import { createFileRoute, Outlet } from "@tanstack/react-router";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import MobileTabBar from "@/components/site/MobileTabBar";
import AriaWidget from "@/components/site/AriaWidget";

export const Route = createFileRoute("/_site")({
  component: SiteLayout,
});

function SiteLayout() {
  return (
    <div className="relative min-h-screen bg-sand text-forest">
      <SiteHeader />
      <main>
        <Outlet />
      </main>
      <SiteFooter />
      <MobileTabBar />
      <AriaWidget />
    </div>
  );
}