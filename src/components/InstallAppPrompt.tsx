"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, PlusSquare, Share, Smartphone, X } from "lucide-react";
import type { Lang } from "@/lib/types";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

interface InstallAppPromptProps {
  lang: Lang;
}

const DISMISS_KEY = "thelooks_install_popup_dismissed";

export function triggerInstallPopup() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("thelooks:open-install"));
  }
}

export function InstallAppPrompt({ lang }: InstallAppPromptProps) {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [open, setOpen] = useState(false);
  const [isIos, setIsIos] = useState(false);
  const [isStandalone, setIsStandalone] = useState(false);
  const [installing, setInstalling] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const nav = window.navigator as Navigator & { standalone?: boolean };
    const win = window as Window & {
      Capacitor?: { isNativePlatform?: () => boolean };
    };

    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      nav.standalone === true ||
      Boolean(win.Capacitor?.isNativePlatform?.());

    setIsStandalone(standalone);
    if (standalone) return;

    const ua = nav.userAgent || "";
    const iosDevice =
      /iPad|iPhone|iPod/.test(ua) ||
      (nav.platform === "MacIntel" && nav.maxTouchPoints > 1);
    setIsIos(iosDevice);

    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      if (!sessionStorage.getItem(DISMISS_KEY)) {
        setOpen(true);
      }
    };

    const handleManualOpen = () => {
      setOpen(true);
    };

    const handleAppInstalled = () => {
      setDeferredPrompt(null);
      setOpen(false);
      setIsStandalone(true);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstall);
    window.addEventListener("thelooks:open-install", handleManualOpen);
    window.addEventListener("appinstalled", handleAppInstalled);

    // Auto-show the sleek install popup after splash clears (2.3s) unless dismissed
    const timer = window.setTimeout(() => {
      if (!sessionStorage.getItem(DISMISS_KEY)) {
        setOpen(true);
      }
    }, 2300);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("beforeinstallprompt", handleBeforeInstall);
      window.removeEventListener("thelooks:open-install", handleManualOpen);
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, []);

  if (isStandalone) return null;

  const dismiss = () => {
    setOpen(false);
    try {
      sessionStorage.setItem(DISMISS_KEY, "1");
    } catch {
      // Ignore storage errors in private browsing
    }
  };

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    setInstalling(true);
    try {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === "accepted") {
        setDeferredPrompt(null);
        setOpen(false);
      }
    } finally {
      setInstalling(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.aside
          key="install-app-popup"
          initial={{ opacity: 0, y: 36, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 28, scale: 0.96 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          aria-label={lang === "pa" ? "ਐਪ ਇੰਸਟਾਲ ਕਰੋ" : "Install THE LOOKS App"}
          className="safe-pb fixed bottom-3 left-3 right-3 z-40 mx-auto max-w-md rounded-2xl border border-[#DFB775]/55 bg-[#121114]/95 p-4 shadow-[0_24px_60px_rgba(0,0,0,0.88)] backdrop-blur-xl sm:bottom-5 sm:left-auto sm:right-5 sm:w-[390px]"
        >
          <div className="flex items-start gap-3">
            <img
              src="/icons/icon-192.png"
              alt="THE LOOKS App"
              width={48}
              height={48}
              className="h-12 w-12 shrink-0 rounded-xl border border-[#DFB775]/40 object-cover"
            />

            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#DFB775]">
                    {lang === "pa" ? "ਐਪ ਇੰਸਟਾਲ ਕਰੋ" : "INSTALL APP"}
                  </p>
                  <h3 className="font-display text-sm font-bold tracking-wide text-white">
                    THE LOOKS Salon
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={dismiss}
                  aria-label={lang === "pa" ? "ਬੰਦ ਕਰੋ" : "Close install prompt"}
                  className="cursor-pointer rounded-full border border-white/15 p-1 text-white/60 transition hover:border-[#DFB775] hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>

              <p className="mt-1 text-xs leading-relaxed text-white/70">
                {lang === "pa"
                  ? "ਤੇਜ਼ ਬੁਕਿੰਗ ਲਈ Android / iPhone ਹੋਮ ਸਕ੍ਰੀਨ 'ਤੇ ਐਪ ਸੇਵ ਕਰੋ।"
                  : "Add THE LOOKS Salon to your Android or iPhone home screen for instant booking."}
              </p>

              {deferredPrompt ? (
                <div className="mt-3 flex items-center gap-2">
                  <button
                    type="button"
                    disabled={installing}
                    onClick={handleInstallClick}
                    className="gold-btn inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] transition active:scale-[0.98] disabled:opacity-60"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    {installing
                      ? lang === "pa"
                        ? "ਇੰਸਟਾਲ ਹੋ ਰਿਹਾ..."
                        : "Installing..."
                      : lang === "pa"
                      ? "ਹੁਣੇ ਇੰਸਟਾਲ ਕਰੋ"
                      : "Install App"}
                  </button>
                  <button
                    type="button"
                    onClick={dismiss}
                    className="cursor-pointer rounded-full border border-white/15 px-3 py-2 text-[11px] font-medium text-white/70 transition hover:border-white/35 hover:text-white"
                  >
                    {lang === "pa" ? "ਬਾਅਦ ਵਿੱਚ" : "Later"}
                  </button>
                </div>
              ) : isIos ? (
                <div className="mt-3 space-y-1.5 rounded-xl border border-[#DFB775]/25 bg-black/40 p-2.5 text-[11px] text-white/80">
                  <p className="flex items-center gap-1.5">
                    <Share className="h-3.5 w-3.5 shrink-0 text-[#DFB775]" />
                    <span>
                      {lang === "pa"
                        ? "1. Safari ਵਿੱਚ Share ਬਟਨ ਦਬਾਓ"
                        : "1. Tap Share in Safari"}
                    </span>
                  </p>
                  <p className="flex items-center gap-1.5">
                    <PlusSquare className="h-3.5 w-3.5 shrink-0 text-[#DFB775]" />
                    <span>
                      {lang === "pa"
                        ? '2. "Add to Home Screen" ਚੁਣੋ'
                        : '2. Tap "Add to Home Screen"'}
                    </span>
                  </p>
                </div>
              ) : (
                <div className="mt-3 space-y-1.5 rounded-xl border border-[#DFB775]/25 bg-black/40 p-2.5 text-[11px] text-white/80">
                  <p className="flex items-center gap-1.5">
                    <Smartphone className="h-3.5 w-3.5 shrink-0 text-[#DFB775]" />
                    <span>
                      {lang === "pa"
                        ? 'Android Chrome ਵਿੱਚ ⋮ ਮੇਨੂ → "Install app" ਦਬਾਓ'
                        : 'In Chrome tap ⋮ menu → "Install app" / "Add to Home screen"'}
                    </span>
                  </p>
                  <p className="flex items-center gap-1.5">
                    <Share className="h-3.5 w-3.5 shrink-0 text-[#DFB775]" />
                    <span>
                      {lang === "pa"
                        ? 'iPhone Safari ਵਿੱਚ Share → "Add to Home Screen"'
                        : 'In iPhone Safari tap Share → "Add to Home Screen"'}
                    </span>
                  </p>
                </div>
              )}
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
