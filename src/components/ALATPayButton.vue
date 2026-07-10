<script setup lang="ts">
import Spinner from "./Spinner.vue";
import { ref } from "vue";
import type { InitPayPayload, TransactionResponse } from "../types";
import useALATPay from "../composables/useALATPay";

const props = withDefaults(defineProps<{ payload: InitPayPayload; buttonText?: string }>(), {
  buttonText: "Pay now",
});

const { setupALATPay } = useALATPay();

const isInitializingPay = ref(false);

const emit = defineEmits<{
  transaction: [response: any];
  close: [];
}>();

const initializePay = async () => {
  // if (!alatpayInstance.value) return;
  isInitializingPay.value = true;
  const payload = {
    ...props.payload,
    onTransaction: (response: TransactionResponse) => {
      console.log(response);
      props.payload.onTransacation
        ? props.payload.onTransacation(response)
        : emit("transaction", response);
      isInitializingPay.value = false;
    },
    onClose: () => {
      props.payload.onClose ? props.payload.onClose() : emit("close");
      isInitializingPay.value = false;
    },
  };
  const alatpayInstance = await setupALATPay(payload);
  alatpayInstance.show();
};
</script>

<template>
  <slot
    name="button"
    :initPayWithALATPay="initializePay"
    :isInitializingPay="isInitializingPay"
    role="button"
  >
    <button @click="initializePay" :disabled="isInitializingPay">
      <span>{{ buttonText }}</span
      ><Spinner v-if="isInitializingPay" />
    </button>
  </slot>
</template>

<style scoped>
button {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  background: #a90836;
  color: #f8f9fa;
  font-weight: 600;
  font-size: 0.875rem;
  border-radius: 8px;
  padding: 12px 20px;
  border: none;
  font-size: 14px;

  &:disabled {
    opacity: 0.9;
    cursor: not-allowed;
  }
}
</style>
