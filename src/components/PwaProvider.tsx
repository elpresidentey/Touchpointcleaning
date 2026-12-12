"use client";

import { useEffect, useRef, useState } from "react";
import { useOffline } from "next/offline";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

const DISMISS_KEY = "touchpoint-install-dismissed";

export function PwaProvider() {
  const isOffline = useOffline();
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isStandalone, setIsStandalone] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const promptRef = useRef<BeforeInstallPromptEvent | null>(null);

  useEffect(() => {
    if (process.env.NODE_ENV === "production" && "serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js", {
        scope: "/",
        updateViaCache: "none",
      }).catch(() => {
        // Offline support is an enhancement; the site works without it.
      });
    } else if ("serviceWorker" in navigator) {
      // Never let a cached production worker serve stale assets during development.
      navigator.serviceWorker
        .getRegistrations()
        .then((registrations) => registrations.forEach((registration) => registration.unregister()))
        .catch(() => {});
    }

    const onBeforeInstallPrompt = (event: Event) => {
      event.preventDefault();
      const promptEvent = event as BeforeInstallPromptEvent;
      promptRef.current = promptEvent;
      setInstallPrompt(promptEvent);
      setShowHelp(false);
    };
    const onAppInstalled = () => {
      promptRef.current = null;
      setInstallPrompt(null);
    };
    const onRequestInstall = () => {
      const promptEvent = promptRef.current;
      if (promptEvent) {
        void promptEvent.prompt().then(() => promptEvent.userChoice);
        promptRef.current = null;
        setInstallPrompt(null);
      } else {
        setDismissed(false);
        setShowHelp(true);
      }
    };

    window.addEventListener("beforeinstallprompt", onBeforeInstallPrompt);
    window.addEventListener("appinstalled", onAppInstalled);
    window.addEventListener("touchpoint:install", onRequestInstall);

    const frame = window.requestAnimationFrame(() => {
      setIsStandalone(
        window.matchMedia("(display-mode: standalone)").matches ||
          (window.navigator as Navigator & { standalone?: boolean }).standalone === true,
      );
      setIsIOS(/iPad|iPhone|iPod/.test(window.navigator.userAgent));
      setDismissed(window.localStorage.getItem(DISMISS_KEY) === "true");
    });

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("beforeinstallprompt", onBeforeInstallPrompt);
      window.removeEventListener("appinstalled", onAppInstalled);
      window.removeEventListener("touchpoint:install", onRequestInstall);
    };
  }, []);

  const handleInstall = async () => {
    if (!installPrompt) return;
    await installPrompt.prompt();
    await installPrompt.userChoice;
    setInstallPrompt(null);
  };

  const handleDismiss = () => {
    setDismissed(true);
    try {
      window.localStorage.setItem(DISMISS_KEY, "true");
    } catch {
      // Storage can be unavailable in private browsing.
    }
  };

  const showInstall =
    !isStandalone && !dismissed && (Boolean(installPrompt) || isIOS || showHelp);

  return (
    <>
      {isOffline && (
        <div
          role="status"
          className="fixed left-1/2 top-20 z-40 -translate-x-1/2 rounded-full bg-yellow-accent px-4 py-2 text-center text-xs font-bold text-deep-green shadow-lg"
        >
          You&apos;re offline — we&apos;ll retry automatically.
        </div>
      )}

      {showInstall && (
        <div className="fixed inset-x-4 bottom-24 z-40 rounded-2xl border border-deep-green/10 bg-white p-4 shadow-2xl shadow-deep-green/20 md:inset-x-auto md:bottom-24 md:right-6 md:w-[320px]">
          <button
            type="button"
            onClick={handleDismiss}
            aria-label="Dismiss install prompt"
            className="absolute right-2 top-2 grid h-7 w-7 place-items-center rounded-full text-lg leading-none text-slate-400 transition hover:bg-slate-100 hover:text-deep-green"
          >
            &times;
          </button>

          <div className="flex items-center gap-3 pr-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/icons/icon-192.png" alt="" className="h-11 w-11 rounded-xl" />
            <div>
              <p className="text-sm font-extrabold text-deep-green">Install Touchpoint</p>
              <p className="text-xs text-slate-600">Quick access from your home screen.</p>
            </div>
          </div>

          {isIOS ? (
            <p className="mt-3 text-xs leading-relaxed text-slate-600">
              Tap <span className="font-bold">Share</span>, then{" "}
              <span className="font-bold">Add to Home Screen</span>.
            </p>
          ) : showHelp && !installPrompt ? (
            <p className="mt-3 text-xs leading-relaxed text-slate-600">
              Open your browser menu and choose{" "}
              <span className="font-bold">Install app</span> or{" "}
              <span className="font-bold">Add to Home Screen</span>.
            </p>
          ) : (
            <button
              type="button"
              onClick={handleInstall}
              className="mt-3 w-full rounded-xl bg-deep-green py-2.5 text-sm font-bold text-white transition hover:bg-green-ink"
            >
              Install app
            </button>
          )}
        </div>
      )}
    </>
  );
}
