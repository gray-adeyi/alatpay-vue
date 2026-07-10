import { inject } from "vue";
import type { ALATPayContext, ALATPaySetupConfig, InitPayPayload } from "../types";
import { ALATPAY_CONTEXT_KEY } from "../plugins/alatpay";

const ALATPAY_WEB_SCRIPT_URL = "https://web.alatpay.ng/js/alatpay.js";

export default function useALATPay() {
  const alatpayContext = inject<ALATPayContext>(ALATPAY_CONTEXT_KEY);

  async function setupALATPay(payload: InitPayPayload) {
    if (!alatpayContext) throw new Error("Unable to load alatpay context");
    await loadALATPayWebScript();
    const { apiKey, businessId, color, currency } = alatpayContext.config;
    const setupConfig = {
      onClose: () => {
        console.warn("ALATPay onClose event not handled");
      },
      onTransacation: (_response) => {
        console.warn("ALATPay onTransacation event not handled.");
      },
      ...payload,
      currency: payload.currency || currency,
      apiKey,
      businessId,
      color,
    } satisfies ALATPaySetupConfig;
    return window.Alatpay.setup(setupConfig);
  }

  return {
    setupALATPay,
  };
}

function loadALATPayWebScript(): Promise<unknown> {
  return new Promise((resolve, reject) => {
    const existingScript = document.querySelector(`script[src="${ALATPAY_WEB_SCRIPT_URL}"]`);
    if (existingScript) {
      resolve(undefined);
    }

    const script = document.createElement("script");
    script.src = ALATPAY_WEB_SCRIPT_URL;
    script.async = true;

    script.onload = () => {
      resolve(undefined);
    };

    script.onerror = () => {
      reject(new Error(`Failed to load ALATPay web script: ${ALATPAY_WEB_SCRIPT_URL}`));
    };

    document.head.appendChild(script);
  });
}
