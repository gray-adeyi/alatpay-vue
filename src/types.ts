import type { Currency } from "./enums";

export type Transaction = {
  readonly amount: number;
  readonly orderId: string;
  readonly description: string | null;
  readonly paymentMethodId: number;
  readonly sessionId: string;
  readonly isAmountDiscrepant: boolean;
  readonly amountSent: number;
  readonly nipTransaction: {
    readonly id: string;
    readonly requestdate: string | null;
    readonly nibssresponse: unknown | null;
    readonly sendstatus: unknown | null;
    readonly sendresponse: null;
    readonly transactionId: string;
    readonly transactionStatus: string;
    readonly log: unknown | null;
    readonly createdAt: string;
    readonly isCallbackValidated: boolean;
    readonly originatoraccountnumber: string;
    readonly originatorname: string;
    readonly bankname: string;
    readonly bankcode: string;
    readonly amount: number;
    readonly narration: string;
    readonly craccountname: string;
    readonly craccount: string;
    readonly paymentreference: string;
    readonly sessionid: string;
  };
  virtualAccount: {
    readonly id: string;
    readonly merchantId: string;
    readonly virtualBankCode: "035";
    readonly virtualBankAccountNumber: string;
    readonly businessBankAccountNumber: string;
    readonly businessBankCode: "035";
    readonly transactionId: string;
    readonly status: string;
    readonly expiredAt: string;
    readonly settlementType: unknown | null;
    readonly createdAt: string;
    readonly fee: number;
    readonly feeBearer: number;
    readonly passCharge: boolean;
    readonly businessId: string;
    readonly businessName: string;
    readonly amount: number;
    readonly currency: Currency;
    readonly orderId: string;
    readonly description: string | null;
    readonly channel: unknown | null;
    readonly subBusinessCode: unknown | null;
    readonly expectedFee: unknown | null;
    readonly customer: unknown | null;
  };
  customer: {
    readonly id: string;
    readonly transactionId: string;
    readonly createdAt: string;
    readonly email: string;
    readonly phone: unknown | null;
    readonly firstName: string;
    readonly lastName: string;
    readonly metadata: unknown | null;
  };
  readonly subBusinessCode: unknown | null;
  readonly isCallbackValidated: boolean;
  readonly feeBearer: number;
  readonly id: string;
  readonly merchantId: string;
  readonly businessId: string;
  readonly channel: unknown | null;
  readonly callbackUrl: unknown | null;
  readonly feeAmount: number;
  readonly businessName: string;
  readonly currency: Currency;
  readonly status: string;
  readonly statusReason: unknown | null;
  readonly settlementType: unknown | null;
  readonly createdAt: string;
  readonly updatedAt: string;
  readonly ngnVirtualBankAccountNumber: unknown | null;
  readonly ngnVirtualBankCode: unknown | null;
  readonly usdVirtualAccountNumber: unknown | null;
  readonly usdVirtualBankCode: unknown | null;
};

export type TransactionResponse = {
  readonly status: true;
  readonly message: "Transaction found";
  readonly data: Transaction | null;
};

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
  onTransacation: (response: TransactionResponse) => void;
  onClose: () => void;
};

export type ALATPayInstance = { show: () => void };

export type ALATPayWebScriptAPI = {
  setup: (config: ALATPaySetupConfig) => ALATPayInstance;
};

export type InitPayPayload = {
  email: string;
  firstName: string;
  lastName: string;
  amount: number;
  phone?: string;
  metadata?: Record<string, any> | null;
  currency?: Currency;
  onTransacation?: (response: TransactionResponse) => void;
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
