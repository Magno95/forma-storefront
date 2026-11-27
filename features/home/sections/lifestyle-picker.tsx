"use client";

import type { ReactNode } from "react";
import { HomeTabs, type HomeTab } from "../home-tabs";
import { useRailSelection } from "../rail-selection";

type Profile = HomeTab & { title: string; description: ReactNode; media: ReactNode };

export function LifestylePicker({ profiles }: { profiles: readonly Profile[] }) {
  const { rail, selected, select, onScroll } = useRailSelection();

  return (
    <div className="-mt-2 flex flex-col items-center gap-8 lg:hidden">
      <HomeTabs
        id="lifestyle"
        label="Fatto per la vita che fai"
        className="scrollbar-hidden -mx-5 flex w-[calc(100%+40px)] gap-2 overflow-x-auto px-5 sm:justify-center"
        tabClassName="font-neue-montreal shrink-0 cursor-pointer rounded-full border border-solid px-[18px] py-3 text-[16px] leading-5 whitespace-nowrap"
        tabs={profiles}
        selected={selected}
        onSelect={select}
      />
      <div className="grid w-full max-w-[560px]">
        {profiles.map((profile, index) => (
          <div
            key={profile.id}
            className="col-start-1 row-start-1 flex flex-col items-start gap-3"
            hidden={selected !== index}
            id={"lifestyle-panel-" + profile.id}
            aria-labelledby={"lifestyle-tab-" + profile.id}
            role="tabpanel"
            tabIndex={0}
          >
            <h3 className="type_base Type_headline5__do08K font-medium! text-black" style={{ margin: 0 }}>
              {profile.title}
            </h3>
            {profile.description}
          </div>
        ))}
      </div>
      <div
        ref={rail}
        onScroll={onScroll}
        aria-hidden="true"
        className="scrollbar-hidden -mx-5 flex w-[calc(100%+40px)] snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5"
      >
        {profiles.map((profile) => (
          <div
            key={profile.id}
            className="relative h-[375px] w-[300px] shrink-0 snap-start overflow-hidden rounded-[20px] bg-[#1a1a1a]"
          >
            {profile.media}
          </div>
        ))}
      </div>
      <div aria-hidden="true" className="flex items-center gap-1.5 rounded-full bg-black/6 px-4 py-3">
        {profiles.map((profile, index) => (
          <span
            key={profile.id}
            className={
              "h-1.5 rounded-[3px] transition-[width,background-color] duration-300 " +
              (selected === index ? "w-6 bg-black/80" : "w-1.5 bg-black/25")
            }
          />
        ))}
      </div>
    </div>
  );
}
