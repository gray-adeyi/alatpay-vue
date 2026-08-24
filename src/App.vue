<script setup lang="ts">
import { computed, ref } from "vue";
import ALATPayButton from "./components/ALATPayButton.vue";

const amount = ref(1000);
const customer = ref({
  firstName: "John",
  lastName: "Doe",
  email: "jd@example.com",
});

const finalAmount = computed(() => (amount.value > 0 ? amount.value : 100));

const buttonText = computed(() => `Pay ${finalAmount.value} now`);

const payload = computed(() => ({
  email: customer.value.email,
  firstName: customer.value.firstName,
  lastName: customer.value.lastName,
  amount: finalAmount.value,
  onTransaction: () => { },
}));
</script>

<template>
  <main>
    <div>
      <div>
        <label for="lastName">First name</label>
        <input name="firstName" type="text" v-model="customer.firstName" />
      </div>
      <div>
        <label for="lastName">Last name</label>
        <input name="lastName" type="text" v-model="customer.lastName" />
      </div>
      <div>
        <label for="email">Email</label>
        <input name="email" type="text" v-model="customer.email" />
      </div>
    </div>
    <div>
      <label for="amount">Amount</label>
      <input name="amount" type="number" v-model="amount" />
    </div>
    <div>
      <ALATPayButton :payload="payload" />
      <ALATPayButton :payload="payload" :buttonText="buttonText" />
      <ALATPayButton :payload="payload">
        <template #button="{ initPayWithALATPay, isInitializingPay }">
          <button @click="initPayWithALATPay">
            <span v-if="isInitializingPay">Loading... </span>Pay Fees
          </button>
        </template>
      </ALATPayButton>
    </div>
  </main>
</template>
