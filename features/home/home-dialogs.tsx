"use client";

import { createContext, useContext, useEffect, useRef, useState, type ComponentProps, type ReactNode } from "react";
import { useAppSelector } from "@/state/hooks";
import { HomeOffer } from "./home-offer";

type Menu = "navigation" | "region";

const HomeDialogContext = createContext<{
  menu: Menu | null;
  openMenu: (menu: Menu) => void;
  openOffer: () => void;
} | null>(null);

export function HomeDialogs({ children }: { children: ReactNode }) {
  const navigation = useRef<HTMLDialogElement>(null);
  const [menu, setMenu] = useState<Menu | null>(null);
  const [offerOpen, setOfferOpen] = useState(false);
  const preferencesOpen = useAppSelector((state) => state.consent.preferencesOpen);
  const canPrompt = useRef(false);

  useEffect(() => {
    canPrompt.current = !preferencesOpen && !menu && !offerOpen;
  }, [preferencesOpen, menu, offerOpen]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (
        !canPrompt.current ||
        document.visibilityState !== "visible" ||
        window.scrollY > 20 ||
        document.activeElement !== document.body
      )
        return;
      try {
        if (!sessionStorage.getItem("home_offer_closed")) setOfferOpen(true);
      } catch {
        // Storage is optional. The promotion remains available in the banner.
      }
    }, 8000);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (menu) navigation.current?.showModal();
  }, [menu]);

  return (
    <HomeDialogContext.Provider value={{ menu, openMenu: setMenu, openOffer: () => setOfferOpen(true) }}>
      {children}
      <dialog
        ref={navigation}
        id="home-menu-panel"
        onClose={() => setMenu(null)}
        className="home-menu"
        aria-label={menu === "region" ? "Cambia regione" : "Navigazione"}
      >
        <form method="dialog">
          <button aria-label="Chiudi menu">×</button>
        </form>
        {menu === "region" ? (
          <nav>
            <a href="/it" lang="it">
              Italia · Italiano
            </a>
            <a href="/en" lang="en">
              English
            </a>
          </nav>
        ) : (
          <nav>
            <a href="https://www.eightsleep.com/it/pod-cover/" data-cta="home_menu_how">
              Come funziona il Pod
            </a>
            <a href="https://www.eightsleep.com/it/accessories/" data-cta="home_menu_accessories">
              Accessori
            </a>
            <a href="#reviews" onClick={() => navigation.current?.close()} data-cta="home_menu_reviews">
              Recensioni
            </a>
            <a href="/it/cart" data-cta="home_menu_cart">
              Carrello
            </a>
            <a href="/it/pod" data-cta="home_menu_offer">
              Accedi all’offerta
            </a>
          </nav>
        )}
      </dialog>
      <HomeOffer open={offerOpen} onClose={() => setOfferOpen(false)} />
    </HomeDialogContext.Provider>
  );
}

function useHomeDialogs() {
  const dialogs = useContext(HomeDialogContext);
  if (!dialogs) throw new Error("Home dialog triggers require HomeDialogs.");
  return dialogs;
}

export function HomeMenuTrigger({ menu, ...props }: ComponentProps<"button"> & { menu: Menu }) {
  const dialogs = useHomeDialogs();
  return (
    <button
      {...props}
      type="button"
      aria-haspopup="dialog"
      aria-controls="home-menu-panel"
      aria-expanded={dialogs.menu === menu}
      onClick={() => dialogs.openMenu(menu)}
    />
  );
}

export function HomeOfferTrigger(props: ComponentProps<"a">) {
  const { openOffer } = useHomeDialogs();
  return (
    <a
      {...props}
      aria-haspopup="dialog"
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        openOffer();
      }}
    />
  );
}
