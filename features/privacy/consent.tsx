"use client";

import { useEffect, useRef, useState } from "react";
import { analyticsConsent, needsAmplitudeConsent, revokeAnalytics } from "@/lib/analytics";
import type { Copy } from "@/lib/copy";

import { useAppDispatch, useAppSelector } from "@/state/hooks";
import { consentPreferencesSet, consentRead, type ConsentChoice } from "./consent-slice";

type ConsentCopy = Pick<Copy, "privacy" | "consentTitle" | "consentDescription" | "accept" | "decline" | "error">;

export function Consent({ labels }: { labels: ConsentCopy }) {
  const dispatch = useAppDispatch();
  const open = useAppSelector((state) => state.consent.preferencesOpen);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);
  const inFlight = useRef(false);

  useEffect(() => {
    const prior = analyticsConsent();
    const choice = prior === "granted" && needsAmplitudeConsent() ? null : prior;
    dispatch(consentRead(choice));
    dispatch(consentPreferencesSet(!choice));
  }, [dispatch]);

  async function choose(choice: ConsentChoice) {
    if (inFlight.current) return;
    inFlight.current = true;
    setBusy(true);
    setError(false);
    try {
      const prior = analyticsConsent();
      const response = await fetch("/api/consent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ choice }),
      });
      if (!response.ok) throw new Error("Consent update failed");
      if (choice === "denied") revokeAnalytics();
      if (choice === "denied" && prior === "granted") {
        window.location.reload();
        return;
      }
      dispatch(consentRead(analyticsConsent()));
      dispatch(consentPreferencesSet(false));
    } catch {
      setError(true);
    } finally {
      inFlight.current = false;
      setBusy(false);
    }
  }

  return (
    <>
      <button
        id="analytics-preferences"
        className="footer-action"
        type="button"
        onClick={() => dispatch(consentPreferencesSet(!open))}
        aria-expanded={open}
      >
        {labels.privacy}
      </button>
      {open && (
        <aside className="consent-panel" aria-labelledby="consent-title">
          <h2 id="consent-title">{labels.consentTitle}</h2>
          <p>{labels.consentDescription}</p>
          <div className="consent-actions">
            <button type="button" disabled={busy} onClick={() => choose("denied")}>
              {labels.decline}
            </button>
            <button type="button" disabled={busy} onClick={() => choose("granted")}>
              {labels.accept}
            </button>
          </div>
          {error && <p role="alert">{labels.error}</p>}
        </aside>
      )}
    </>
  );
}

export function ConsentPreferencesButton({ className, cta }: { className: string; cta: string }) {
  const dispatch = useAppDispatch();
  const open = useAppSelector((state) => state.consent.preferencesOpen);

  return (
    <button
      type="button"
      className={className}
      data-cta={cta}
      aria-expanded={open}
      onClick={() => dispatch(consentPreferencesSet(!open))}
    >
      Impostazioni dei cookie
    </button>
  );
}
