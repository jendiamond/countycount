<script setup>
import { useAccount } from './useAccount.js';

defineProps({
  reason: { type: String, required: true },
});

const { user, accountProblem, signIn } = useAccount();
</script>

<template>
  <p v-if="accountProblem" class="problem" role="alert">{{ accountProblem }}</p>
  <p v-if="user === undefined && !accountProblem" class="quiet">Loading…</p>
  <template v-else-if="user === null">
    <p>{{ reason }}</p>
    <button class="main-button" type="button" @click="signIn">Sign in with Google</button>
  </template>
</template>
