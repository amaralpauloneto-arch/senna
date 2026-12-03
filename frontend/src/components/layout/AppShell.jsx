import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { TopNav } from "./TopNav";
import { LeftSidebar } from "./LeftSidebar";
import { RightSidebar } from "./RightSidebar";
import { MobileNav } from "./MobileNav";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}

export function AppShell() {
  return (
    <div className="flex min-h-dvh flex-col bg-cream">
      <ScrollToTop />
      <TopNav />
      <div className="relative flex min-w-0 flex-1">
        <LeftSidebar />
        <main className="mx-auto w-full max-w-[1240px] flex-1 px-4 pt-5 pb-24 sm:px-6 md:pb-12">
          <Outlet />
        </main>
        <RightSidebar />
      </div>
      <MobileNav />
    </div>
  );
}
