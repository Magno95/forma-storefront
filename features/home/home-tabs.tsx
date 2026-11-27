"use client";

import type { KeyboardEvent } from "react";
import { alignInRail } from "./rail-selection";

export type HomeTab = { id: string; label: string; cta: string };

type Props = {
  id: string;
  label: string;
  className: string;
  tabClassName: string;
  tabs: readonly HomeTab[];
  selected: number;
  onSelect: (index: number) => void;
};

export function HomeTabs({ id, label, className, tabClassName, tabs, selected, onSelect }: Props) {
  function moveFocus(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const positions: Record<string, number> = {
      ArrowRight: (index + 1) % tabs.length,
      ArrowLeft: (index + tabs.length - 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    };
    if (!Object.hasOwn(positions, event.key)) return;
    event.preventDefault();
    const next = event.currentTarget.parentElement?.children[positions[event.key]];
    if (next instanceof HTMLButtonElement) {
      next.focus({ preventScroll: true });
      next.click();
    }
  }

  return (
    <div role="tablist" aria-label={label} className={className}>
      {tabs.map((tab, index) => (
        <button
          key={tab.id}
          type="button"
          role="tab"
          id={`${id}-tab-${tab.id}`}
          aria-selected={selected === index}
          aria-controls={`${id}-panel-${tab.id}`}
          tabIndex={selected === index ? 0 : -1}
          className={tabClassName}
          data-cta={tab.cta}
          onClick={({ currentTarget }) => {
            onSelect(index);
            if (currentTarget.parentElement) alignInRail(currentTarget.parentElement, currentTarget);
          }}
          onKeyDown={(event) => moveFocus(event, index)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
