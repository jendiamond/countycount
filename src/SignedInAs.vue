<script setup>
import { useAccount } from './useAccount.js';

const { user, signOut } = useAccount();
</script>

<template>
  <p v-if="user" class="quiet account">
    Signed in as {{ user.email }}
    <button type="button" @click="signOut">Sign out</button>
  </p>
</template>
