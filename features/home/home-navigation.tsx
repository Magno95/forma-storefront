"use client";

import { useEffect, useState, type ReactNode } from "react";

const promotionScrollBuffer = 32;

type Props = {
  skipLinks: ReactNode;
  promotion: ReactNode;
  children: ReactNode;
};

export function HomeNavigation({ skipLinks, promotion, children }: Props) {
  const [scroll, setScroll] = useState({ scrolled: false, promotionHidden: false });
  const [promotionFocused, setPromotionFocused] = useState(false);
  const promotionCollapsed = scroll.promotionHidden && !promotionFocused;

  useEffect(() => {
    const scroller = document.scrollingElement;
    if (!scroller) return;

    const readPosition = () => {
      // Ignore rubber-band overscroll at either end of the document.
      return Math.max(0, Math.min(scroller.scrollTop, scroller.scrollHeight - scroller.clientHeight));
    };

    let turningPoint = readPosition();
    let scrolled = turningPoint > 0;
    let promotionHidden = turningPoint >= promotionScrollBuffer;
    if (scrolled) setScroll({ scrolled, promotionHidden });

    function onScroll() {
      const position = readPosition();
      const nextScrolled = position > 0;
      let nextHidden = false;

      if (nextScrolled) {
        // Measure from the furthest point reached in the current visibility state.
        if (promotionHidden) {
          turningPoint = Math.max(turningPoint, position);
          nextHidden = turningPoint - position < promotionScrollBuffer;
        } else {
          turningPoint = Math.min(turningPoint, position);
          nextHidden = position - turningPoint >= promotionScrollBuffer;
        }
      }

      if (!nextScrolled || nextHidden !== promotionHidden) turningPoint = position;
      if (nextScrolled === scrolled && nextHidden === promotionHidden) return;

      scrolled = nextScrolled;
      promotionHidden = nextHidden;
      setScroll({ scrolled, promotionHidden });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className="home-navigation NavBar_container__jaa13"
      tabIndex={-1}
      id="header"
      data-home-section="navigation"
      data-scrolled={scroll.scrolled}
      data-promo-collapsed={promotionCollapsed}
    >
      {skipLinks}
      <div className="NavBar_nav_container__WJCMn">
        <div data-nav-slider="true" className="NavBar_nav_slider__AVINl NavBar_nav_container_floating__ChpgK">
          <div
            id="promo_bar"
            className="PromoBar_promo_bar__kYYJM relative"
            inert={promotionCollapsed}
            onFocus={(event) => setPromotionFocused(event.target.matches(":focus-visible"))}
            onBlur={() => setPromotionFocused(false)}
          >
            {promotion}
          </div>
          {children}
        </div>
      </div>
    </header>
  );
}
