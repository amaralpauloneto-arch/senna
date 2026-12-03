import { PeopleSuggestions } from "../people/PeopleSuggestions";
import { TrendsCard } from "../feed/TrendsCard";
import { SiteFooter } from "./SiteFooter";

export function RightSidebar() {
  return (
    <aside className="hidden w-[304px] flex-shrink-0 xl:block">
      <div className="sticky top-24 space-y-4">
        <PeopleSuggestions />
        <TrendsCard />
        <SiteFooter />
      </div>
    </aside>
  );
}
