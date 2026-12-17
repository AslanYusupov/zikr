import { useZikr } from "./store";

let iosInput: HTMLInputElement | null = null;
let lastFire = 0;

function vibrateOn() {
  try {
    if (useZikr.getState().vibrate === false) return false;
    if (useZikr.getState().vibrate === true) return true;
  } catch {
    /* настройки ещё не поднялись */
  }
  try {
    const raw = localStorage.getItem("nur-zikr-v1");
    if (!raw) return true;
    const state = JSON.parse(raw).state;
    return state?.vibrate !== false;
  } catch {
    return true;
  }
}

function isIos() {
  if (document.documentElement.dataset.os === "ios") return true;
  return /iPhone|iPad|iPod/i.test(navigator.userAgent || "");
}

function iosTick() {
  if (!iosInput || !iosInput.isConnected) {
    const input = document.createElement("input");
    input.type = "checkbox";
    input.tabIndex = -1;
    input.setAttribute("switch", "");
    input.setAttribute("aria-hidden", "true");
    input.style.cssText = "position:fixed;left:0;top:0;width:44px;height:44px;opacity:0.02;border:0;margin:0;z-index:-1";
    (document.body || document.documentElement).append(input);
    iosInput = input;
  }
  iosInput.click();
}

function buzz() {
  if (typeof navigator.vibrate !== "function") return false;
  try {
    return navigator.vibrate(30) !== false;
  } catch {
    return false;
  }
}

export function triggerHaptic(from: boolean | "down" | "click" = "click") {
  if (typeof window === "undefined") return;
  const forced = from === true;
  const kind = from === "down" ? "down" : "click";
  if (!forced && !vibrateOn()) return;
  const now = Date.now();
  const ios = isIos();
  try {
    if (ios) {
      if (!forced && kind !== "click") return;
      if (!forced && now - lastFire < 280) return;
      lastFire = now;
      iosTick();
      return;
    }
    if (!forced && kind !== "click") return;
    if (!forced && now - lastFire < 280) return;
    if (buzz()) lastFire = now;
  } catch {
    /* отклик не должен останавливать счёт */
  }
}