"use client";

import { useEffect, useRef, useState } from "react";

const answers = ["Ho caldo o freddo", "Non riesco ad addormentarmi", "Mi sveglio spesso", "Russo"];

export function HomeOffer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [offer, setOffer] = useState(false);

  useEffect(() => {
    if (open) dialog.current?.showModal();
  }, [open]);

  function close() {
    try {
      sessionStorage.setItem("home_offer_closed", "1");
    } catch {
      /* Optional UI preference. */
    }
    setOffer(false);
    onClose();
  }

  return (
    <dialog className="home-offer" ref={dialog} onClose={close} aria-labelledby="home-offer-title">
      {open && (
        <div className="home-offer-layout">
          <picture>
            <source media="(max-width: 767px)" srcSet="/eight-sleep/offer-window-mobile.avif" />
            <img src="/eight-sleep/offer-window-desktop.avif" alt="" />
          </picture>
          <form method="dialog">
            <button aria-label="Chiudi offerta">×</button>
          </form>
          <div className="home-offer-copy">
            <h2 id="home-offer-title">Scopri i nostri Saldi Black Friday</h2>
            <p>Fino a 700 € di sconto sul Pod + Base.*</p>
            {offer ? (
              <a className="offer-submit" href="/it/pod" data-cta="home_popup_shop">
                Accedi all’offerta
              </a>
            ) : (
              <>
                <p className="offer-question">Qual è la tua sfida principale quando si tratta di dormire?</p>
                {answers.map((answer) => (
                  <button key={answer} className="offer-answer" onClick={() => setOffer(true)}>
                    {answer}
                  </button>
                ))}
                <button className="offer-skip" onClick={() => setOffer(true)}>
                  Salta la domanda
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
