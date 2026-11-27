"use client";

import { useRef, useState } from "react";

export function useRailSelection(alignment: "start" | "center" = "start") {
  const rail = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState(0);

  function select(index: number) {
    setSelected(index);
    const viewport = rail.current;
    const item = (track.current ?? viewport)?.children[index];
    if (viewport && item instanceof HTMLElement && item.offsetWidth) {
      alignInRail(viewport, item, alignment);
    }
  }

  function onScroll() {
    const viewport = rail.current;
    if (!viewport?.clientWidth) return;
    const items = (track.current ?? viewport).children;
    let nearest = 0;
    let distance = Infinity;
    Array.from(items).forEach((item, index) => {
      const offset = Math.abs(railOffset(viewport, item, alignment));
      if (offset < distance) {
        nearest = index;
        distance = offset;
      }
    });
    if (items.length) setSelected(nearest);
  }

  return { rail, track, selected, select, onScroll };
}

export function alignInRail(rail: HTMLElement, item: HTMLElement, alignment: "start" | "center" = "start") {
  rail.scrollLeft += railOffset(rail, item, alignment);
}

function railOffset(rail: HTMLElement, item: Element, alignment: "start" | "center") {
  const viewport = rail.getBoundingClientRect();
  const box = item.getBoundingClientRect();
  if (alignment === "center") return box.left + box.width / 2 - viewport.left - rail.clientWidth / 2;
  return box.left - viewport.left - (parseFloat(getComputedStyle(rail).paddingLeft) || 0);
}
