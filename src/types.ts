import type { Currency } from "./enums";

export type ALATPaySetupConfig = {
  apiKey: string;
  businessId: string;
  color?: string;
  email: string;
  firstName: string;
  lastName: string;
  amount: number;
  currency: Currency;
  phone?: string;
  metadata?: Record<string, any> | null;
  onTransacation: (response: any) => void;
  onClose: () => void;
};

export type ALATPayWebScriptAPI = {
  setup: (config: ALATPaySetupConfig) => { show: () => void };
};

export type InitPayPayload = {
  email: string;
  firstName: string;
  lastName: string;
  amount: number;
  phone?: string;
  metadata?: Record<string, any> | null;
  currency?: Currency;
  onTransacation?: (response: any) => void;
  onClose?: () => void;
};

export type ALATPayInitConfig = {
  publicKey?: string;
  businessId?: string;
  color?: string;
  currency: Currency;
};

export type ALATPayContextConfig = {
  apiKey: string;
  businessId: string;
  color?: string;
  currency: Currency;
};

export type ALATPayContext = { config: ALATPayContextConfig };
