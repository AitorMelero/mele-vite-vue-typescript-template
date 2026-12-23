<script setup lang="ts">
import { useCounterStore } from '@/stores/counter';

const counter = useCounterStore();
</script>

<template>
    <main>
        <h1>Vue + TypeScript + Vue Router + Pinia</h1>
        <button type="button" @click="counter.increment()">
            Contador: {{ counter.count }} (doble: {{ counter.double }})
        </button>
    </main>
</template>
