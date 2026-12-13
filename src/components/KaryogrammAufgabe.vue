<script setup lang="ts">
// Exercise: look at the karyogram of one invented cell, count the chromosomes and read the sex. Logic in Karyogramm.ts.
// It emits {count, sex}; the explainer draws "Prüfen" and gives the message of a typical mistake.
import { computed, ref } from "vue";
import { KARYOTYPES, ROD_WIDTH, generate, layout, total } from "./Karyogramm.ts";

const props = defineProps<{
  /** The task text. */
  task: string;
  /** Alternative text of the karyogram, with {n} for the number of chromosomes shown. */
  alt: string;
  /** Label of the choice of the count. */
  countLabel: string;
  /** Label of the choice of the sex. */
  sexLabel: string;
  /** Texts of the choices of the sex, woman and man. */
  sexNames: { f: string; m: string };
  /** Placeholder of an empty choice. */
  choose: string;
  /** Message when the learner counted pairs instead of chromosomes. */
  pairsMessage: string;
  /** Message when the count is right and the sex is not. */
  sexMessage: string;
  /** Message for any other wrong count. */
  countMessage: string;
  /** The task number, which the explainer gives. */
  seed: number;
  /** Whether the explainer checked the answer the form gives now. */
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [{ count: number; sex: string } | undefined] }>();

const karyotype = computed(() => KARYOTYPES[generate(props.seed).karyotype] ?? KARYOTYPES[0]!);
const data = computed(() => layout(karyotype.value));
const count = ref("");
const sex = ref("");
const label = computed(() => props.alt.replace(/\{n\}/g, String(total(karyotype.value))));
const counts = [23, 44, 45, 46, 47, 48];

function update(): void {
  emit("answer", count.value !== "" && sex.value !== "" ? { count: Number(count.value), sex: sex.value } : undefined);
}
</script>

<template>
  <div class="kg-aufgabe">
    <p>{{ task }}</p>
    <svg :viewBox="`0 0 ${data.width} ${data.height}`" role="img" :aria-label="label" class="kg-svg">
      <g v-for="slot in data.placed" :key="slot.name">
        <g v-for="(rod, i) in slot.rods" :key="i">
          <rect :x="rod.x" :y="rod.y" :width="ROD_WIDTH" :height="rod.height" rx="3" class="kg-rod" />
          <line
            :x1="rod.x - 1"
            :y1="rod.y + rod.waist"
            :x2="rod.x + ROD_WIDTH + 1"
            :y2="rod.y + rod.waist"
            class="kg-waist"
          />
        </g>
        <text :x="slot.labelX" :y="slot.labelY" text-anchor="middle" class="kg-label">{{ slot.name }}</text>
      </g>
    </svg>
    <label class="kg-field">
      {{ countLabel }}
      <select v-model="count" @change="update">
        <option value="">{{ choose }}</option>
        <option v-for="c in counts" :key="c" :value="String(c)">{{ c }}</option>
      </select>
    </label>
    <label class="kg-field">
      {{ sexLabel }}
      <select v-model="sex" @change="update">
        <option value="">{{ choose }}</option>
        <option value="f">{{ sexNames.f }}</option>
        <option value="m">{{ sexNames.m }}</option>
      </select>
    </label>
  </div>
</template>

<style scoped>
.kg-svg {
  display: block;
  width: 100%;
  max-width: 34rem;
  margin: 0.5rem auto;
}
.kg-rod {
  fill: var(--page-accent);
  stroke: var(--page-text);
  stroke-width: 0.8;
}
.kg-waist {
  stroke: var(--page-background);
  stroke-width: 2;
}
.kg-label {
  fill: var(--page-text);
  font-size: 11px;
}
.kg-field {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
  margin: 0.5rem 0;
}
.kg-field select {
  min-height: 2.75rem;
  min-width: 8rem;
  font-size: 1rem;
}
</style>
