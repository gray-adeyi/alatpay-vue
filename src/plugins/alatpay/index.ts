import type { App, Plugin } from "vue";
import type { ALATPayContext, ALATPayInitConfig } from "../../types";
import ALATPayButton from "../../components/ALATPayButton.vue";

export const ALATPAY_CONTEXT_KEY = "$ALATPay";

export function initALATPay(config: ALATPayInitConfig): Plugin<[]> {
  const alatpayContext: ALATPayContext = {
    config: { ...config, apiKey: config.publicKey },
  };
  return {
    install(app: App) {
      app.component("ALATPayButton", ALATPayButton);
      app.provide(ALATPAY_CONTEXT_KEY, alatpayContext);
    },
  };
}
