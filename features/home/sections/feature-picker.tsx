"use client";

import type { ReactNode } from "react";
import { HomeTabs, type HomeTab } from "../home-tabs";
import { useRailSelection } from "../rail-selection";

type Feature = HomeTab & { media: ReactNode; description: ReactNode };

export function FeaturePicker({ features }: { features: readonly Feature[] }) {
  const { rail, selected, select, onScroll } = useRailSelection();

  return (
    <div className="relative mx-auto w-full max-w-[1600px] overflow-hidden bg-white lg:min-h-[800px] lg:max-h-[100svh] min-[100rem]:rounded-[16px]">
      <div className="mx-auto flex w-full flex-col items-center gap-10 px-5 py-16 lg:h-full lg:flex-row lg:gap-16 lg:px-16 lg:py-20 min-[100rem]:px-[80px]">
        <div className="flex w-full flex-col gap-8 lg:h-full lg:w-106.5 lg:shrink-0 lg:gap-10">
          <div className="flex flex-col gap-[22px]">
            <div className="flex items-start justify-between gap-4 lg:block">
              <p className="font-plex-mono text-[14px] leading-[19.6px] font-medium tracking-[0] text-[#151514] uppercase">
                Funzionalità del Pod 6
              </p>
              <div className="lg:hidden">
                <svg width={29} height={29} viewBox="0 0 29 29" fill="none" aria-hidden="true" className="shrink-0">
                  <circle cx="14.5" cy="14.5" r="13.5" stroke="black" strokeOpacity="0.12" strokeWidth="2" />
                  <circle
                    cx="14.5"
                    cy="14.5"
                    r="13.5"
                    stroke="black"
                    strokeWidth="2"
                    strokeLinecap="butt"
                    transform="rotate(-90 14.5 14.5)"
                    strokeDasharray="84.82300164692441"
                    strokeDashoffset="84.82300164692441"
                  />
                </svg>
              </div>
            </div>
            <div className="relative">
              <HomeTabs
                id="pod-features"
                label="Funzionalità del Pod 6"
                className="scrollbar-hidden relative -mx-5 flex scroll-px-5 items-start gap-6 overflow-x-auto px-5 sm:gap-8 lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:px-0"
                tabClassName="font-neue-montreal text-[32px] leading-[35.2px] font-medium tracking-[0.44px] max-lg:whitespace-nowrap lg:text-[36px] lg:leading-[39.6px] lg:tracking-[0.36px] block shrink-0 cursor-pointer text-left text-[#151514] transition-colors ease-out max-lg:font-bold max-lg:tracking-[0.14px] max-sm:text-[14px] max-sm:leading-[18px] sm:max-lg:text-[16px] sm:max-lg:leading-[20px] max-lg:border-b-[1.5px] max-lg:pb-2 lg:transition-none"
                tabs={features}
                selected={selected}
                onSelect={select}
              />
            </div>
            <div className="hidden lg:block">
              <svg width={29} height={29} viewBox="0 0 29 29" fill="none" aria-hidden="true" className="shrink-0">
                <circle cx="14.5" cy="14.5" r="13.5" stroke="black" strokeOpacity="0.12" strokeWidth="2" />
                <circle
                  cx="14.5"
                  cy="14.5"
                  r="13.5"
                  stroke="black"
                  strokeWidth="2"
                  strokeLinecap="butt"
                  transform="rotate(-90 14.5 14.5)"
                  strokeDasharray="84.82300164692441"
                  strokeDashoffset="84.82300164692441"
                />
              </svg>
            </div>
          </div>
          <div
            aria-hidden="true"
            className="scrollbar-hidden -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto overflow-y-hidden px-5 lg:hidden"
            ref={rail}
            onScroll={onScroll}
          >
            {features.map((feature, index) => (
              <div
                className="relative aspect-[322/225] overflow-hidden rounded-[16px] lg:hidden w-[calc(100%-32px)] shrink-0 snap-start snap-always last:snap-end"
                key={feature.id}
                onClick={() => select(index)}
              >
                {feature.media}
              </div>
            ))}
          </div>
          <div className="grid relative w-full">
            {features.map((feature, index) => (
              <div
                role="tabpanel"
                id={"pod-features-panel-" + feature.id}
                aria-labelledby={"pod-features-tab-" + feature.id}
                aria-hidden={selected !== index}
                className="relative flex h-full flex-col justify-between [grid-area:1/1]"
                key={feature.id}
                hidden={selected !== index}
                tabIndex={0}
              >
                {feature.description}
              </div>
            ))}
          </div>
          <a
            id="pod-6-home-new-to-pod-6-hiw"
            className="Button_base__NYfuD Button_dark__hONrt h-[52px]! min-w-max! self-start px-8! py-0! max-lg:self-center"
            role="link"
            href="https://www.eightsleep.com/it/how-it-works/"
            data-cta="home_features_new-to-pod-6-hiw"
          >
            <span style={{ opacity: 1 }} className="Button_button_span__owTS_">
              Scopri come funziona
            </span>
          </a>
        </div>
        <div className="hidden w-full justify-center lg:flex lg:min-w-0 lg:flex-1">
          <div className="relative aspect-square w-full max-w-[640px] overflow-hidden rounded-[16px]">
            {features.map((feature, index) => (
              <div key={feature.id} className="absolute inset-0" hidden={selected !== index} aria-hidden="true">
                {feature.media}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
