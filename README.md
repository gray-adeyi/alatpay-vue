# @gray-adeyi/alatpay-vue

A Vue plugin for ALATPay integration.

## Features

- Typescript support
- Customizable pay button
- Composable for custom pay button implementation

## Installation

#### **Npm**

```bash
npm i @gray-adeyi/alatpay-vue
```

#### **Yarn**

```bash
yarn add @gray-adeyi/alatpay-vue
```

#### **Pnpm**

```bash
pnpm i @gray-adeyi/alatpay-vue
```

#### **Bun**

```bash
bun add @gray-adeyi/alatpay-vue
```

## Usage

After installation, update your `main.ts/main.js` file to register alatpay as a
plugin like so.

```typescript
// File: src/main.ts

import { createApp } from "vue";
import App from "./App.vue";
import { initALATPay } from "@gray-adeyi/alatpay-vue";

// The `initALATPay` function returns  a plugin that provides the ALATPayCotext context and also registers the 
// `ALATPayButton` component to your project. The `initALATPay` function takes in an optional config with a type 
// definition of `ALATPayInitConfig` which let's you configure alatpay with your publicKey,businessId, currency, color 
// e.t.c. You don't need to provide this optional config if your alatpay's integration public key is set in your 
// environmental variables as `VITE_ALATPAY_PUBLIC_KEY` and `VITE_ALATPAY_BUSINESS_ID` and your preferred currency is NGN. In a situation where this environmental variable is set and 
// a publicKey is provided in the configs, the publicKey in the configs takes precedence.

const app = createApp(App);

// Initialize alatpay plugin
const alatpay = initALATPay(); // You may choose to provide additional configs.
// Use the plugin
app.use(alatpay);
app.mount("#app");
```

Use the `ALATPayButton` component where payment needs to be initiated.

```vue
// File src/App.vue
<script setup lang="ts">
import { computed, ref } from "vue";
import '@gray-adeyi/alatpay-vue/styles'// Import default ALATPay Button styling
import type { TransactionResponse, InitPayPayload } from "@gray-adeyi/alatpay-vue";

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
  onTransacation: (response: TransactionResponse) => {/* do something with the response data */},
} satisfies InitPayPayload));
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
      <!-- The ALATPayButton component is registered globally, does not require an import -->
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
<style scoped>
</style>
```

The example above shows three variations of using the `ALATPayButton` component.
The first uses the default button styling and button text, the second updates
the default button text, and the third uses your button instead. This makes it
the most preferred variant when you need a button with your styling.

## API Reference

Coming soon...

## Sponsorship

Every little donation goes a long way. You can also give this project a star in
its GitHub repository it helps ♥️

- [Star on GitHub](https://www.github.com/gray-adeyi/alatpay-vue)
- [Buy me a coffee](https://www.buymeacoffee.com/jigani)

## Contributing

You might encounter bugs while using this project or have feature enhancements
you'd like to share with the project. Create an issue on the project's
[GitHub](https://www.github.com/gray-adeyi/alatpay-vue) page.
