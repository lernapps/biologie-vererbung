<script setup lang="ts">
// Exercise: look at an invented family tree and choose the mode of inheritance that fits. Logic in Stammbaum.ts.
// It emits the chosen mode ("ad", "ar" or "xr"); the explainer draws "Prüfen" and gives the message of a mistake.
import { computed, ref } from "vue";
import { FAMILIES, SYMBOL, generate, layout } from "./Stammbaum.ts";

const props = defineProps<{
  /** The task text. */
  task: string;
  /** Alternative text of the tree, with {n} for the number of persons and {a} for the number of affected persons. */
  alt: string;
  /** Legend under the tree. */
  legend: string;
  /** Name of the three modes of inheritance. */
  names: { ad: string; ar: string; xr: string };
  /** The messages for the typical mistakes, in the order of about.mistakes. */
  mistakes: string[];
  /** The task number, which the explainer gives. */
  seed: number;
  /** Whether the explainer checked the answer the form gives now. */
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [string | undefined] }>();

const family = computed(() => FAMILIES[generate(props.seed).family] ?? FAMILIES[0]!);
const data = computed(() => layout(family.value.persons));
const chosen = ref("");
const label = computed(() =>
  props.alt
    .replace(/\{n\}/g, String(family.value.persons.length))
    .replace(/\{a\}/g, String(family.value.persons.filter((p) => p.affected).length)),
);
const description = computed(() =>
  family.value.persons
    .map(
      (p) =>
        `${p.id} ${p.sex === "m" ? "Mann" : "Frau"}${p.affected ? " betroffen" : ""}${p.parents ? ` Kind von ${p.parents.join(" und ")}` : ""}`,
    )
    .join(", "),
);
function pick(mode: string): void {
  chosen.value = mode;
  emit("answer", mode);
}
</script>

<template>
  <div class="sb-aufgabe">
    <p>{{ task }}</p>
    <svg
      :viewBox="`0 0 ${data.width} ${data.height}`"
      role="img"
      :aria-label="`${label} ${description}.`"
      class="sb-svg"
    >
      <line v-for="(l, i) in data.lines" :key="i" :x1="l.x1" :y1="l.y1" :x2="l.x2" :y2="l.y2" class="sb-line" />
      <g v-for="p in data.placed" :key="p.person.id">
        <rect
          v-if="p.person.sex === 'm'"
          :x="p.x - SYMBOL / 2"
          :y="p.y - SYMBOL / 2"
          :width="SYMBOL"
          :height="SYMBOL"
          :class="p.person.affected ? 'sb-on' : 'sb-off'"
        />
        <circle v-else :cx="p.x" :cy="p.y" :r="SYMBOL / 2" :class="p.person.affected ? 'sb-on' : 'sb-off'" />
        <text :x="p.x" :y="p.y + SYMBOL / 2 + 11" text-anchor="middle" class="sb-id">{{ p.person.id }}</text>
      </g>
    </svg>
    <p class="sb-legend">{{ legend }}</p>
    <fieldset class="sb-options">
      <legend class="sb-hidden">{{ task }}</legend>
      <label v-for="mode in ['ad', 'ar', 'xr']" :key="mode" class="sb-option">
        <input type="radio" name="erbgang" :value="mode" :checked="chosen === mode" @change="pick(mode)" />
        {{ names[mode as "ad" | "ar" | "xr"] }}
      </label>
    </fieldset>
  </div>
</template>

<style scoped>
.sb-svg {
  display: block;
  width: 100%;
  max-width: 28rem;
  margin: 0.5rem auto;
}
.sb-line {
  stroke: var(--page-text);
  stroke-width: 1.5;
}
.sb-on {
  fill: var(--page-text);
  stroke: var(--page-text);
  stroke-width: 2;
}
.sb-off {
  fill: var(--page-background);
  stroke: var(--page-text);
  stroke-width: 2;
}
.sb-id {
  fill: var(--page-text);
  font-size: 11px;
}
.sb-legend {
  color: var(--page-muted);
  font-size: 0.9rem;
}
.sb-options {
  border: 0;
  padding: 0;
  margin: 0.5rem 0;
}
.sb-option {
  display: block;
  min-height: 2.75rem;
  padding: 0.5rem 0;
}
.sb-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
}
</style>
