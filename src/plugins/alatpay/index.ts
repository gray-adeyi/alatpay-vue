import type { App, Plugin } from "vue";
import type { ALATPayContext, ALATPayInitConfig } from "../../types";
import ALATPayButton from "../../components/ALATPayButton.vue";
import { Currency } from "../../enums";

export const ALATPAY_CONTEXT_KEY = "$ALATPay";

const MISSING_PUBLIC_KEY_ERROR_MSG = `Your ALATPay integration public key is missing.
Please provide it in the ALATPayInitConfig or set it in the environmental variables as VITE_ALATPAY_PUBLIC_KEY`;
const MISSING_BUSINESS_ID_ERROR_MSG = `Your ALATPay integration business id is missing.
Please provide it in the ALATPayInitConfig or set it in the environmental variables as VITE_ALATPAY_BUSINESS_ID`;

export function initALATPay(config?: ALATPayInitConfig): Plugin<[]> {
  const apiKey = config?.publicKey || import.meta.env.VITE_ALATPAY_PUBLIC_KEY;
  if (!apiKey) throw new Error(MISSING_PUBLIC_KEY_ERROR_MSG);
  const businessId = config?.businessId || import.meta.env.VITE_ALATPAY_BUSINESS_ID;
  if (!businessId) throw new Error(MISSING_BUSINESS_ID_ERROR_MSG);

  const alatpayContext: ALATPayContext = {
    config: { currency: Currency.NGN, ...config, apiKey, businessId },
  };
  return {
    install(app: App) {
      app.component("ALATPayButton", ALATPayButton);
      app.provide(ALATPAY_CONTEXT_KEY, alatpayContext);
    },
  };
}
