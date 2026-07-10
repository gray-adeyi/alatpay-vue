import type { ALATPayWebScriptAPI } from "./types";
export {};

declare global {
  interface Window {
    readonly Alatpay: ALATPayWebScriptAPI;
  }
}
