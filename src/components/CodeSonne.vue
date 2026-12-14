<script setup lang="ts">
// Exercise: write the mRNA for a template strand base by base, then choose the amino acid of each codon with the help of
// the code sun. Its logic is in CodeSonne.ts (copied idea: the exercise contract of MikroskopZoom/ProzentFeld). It emits
// the answer {mrna, aminos}; the explainer draws "Prüfen", checks and gives the message of a typical mistake.
import { computed, ref } from "vue";
import { AMINO, generate, sunSegments } from "./CodeSonne.ts";

const props = defineProps<{
  /** The task text. */
  task: string;
  /** Label above the template strand. */
  templateLabel: string;
  /** Label of the mRNA row. */
  mrnaLabel: string;
  /** Label of the row of amino acids. */
  aminoLabel: string;
  /** Name of a base field for screen readers, with {n} for its number. */
  baseField: string;
  /** Name of an amino acid field for screen readers, with {n} for the codon number. */
  aminoField: string;
  /** Placeholder of an empty choice. */
  choose: string;
  /** Title of the code sun. */
  sunTitle: string;
  /** Alternative text of the code sun. */
  sunAlt: string;
  /** The messages for the typical mistakes, in the order of about.mistakes. */
  mistakes: string[];
  /** Message when a base of the mRNA is wrong, with {n} for its number. */
  mrnaHint: string;
  /** Message when an amino acid is wrong, with {n} for its codon number. */
  aminoHint: string;
  /** The task number, which the explainer gives. */
  seed: number;
  /** Whether the explainer checked the answer the form gives now. */
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [{ mrna: string; aminos: string[] } | undefined] }>();

const current = computed(() => generate(props.seed, props));
const bases = ref<string[]>(Array.from({ length: 9 }, () => ""));
const aminos = ref<string[]>(Array.from({ length: 3 }, () => ""));
const segments = sunSegments();
const letters = ["A", "U", "G", "C", "T"];
const aminoList = Object.entries(AMINO).sort((a, b) => a[1].name.localeCompare(b[1].name, "de"));

function update(): void {
  const full = bases.value.every((b) => b !== "") && aminos.value.every((a) => a !== "");
  emit("answer", full ? { mrna: bases.value.join(""), aminos: [...aminos.value] } : undefined);
}
const fill = (text: string, n: number) => text.replace(/\{n\}/g, String(n));
</script>

<template>
  <div class="code-sonne">
    <p>{{ task }}</p>
    <p class="cs-label">{{ templateLabel }}</p>
    <p class="cs-template" aria-hidden="false">
      <span v-for="(triplet, i) in current.template" :key="i" class="cs-triplet">{{ triplet }}</span>
    </p>
    <p class="cs-label">{{ mrnaLabel }}</p>
    <div class="cs-row">
      <div v-for="t in 3" :key="t" class="cs-triplet">
        <label v-for="b in 3" :key="b" class="cs-field">
          <span class="cs-hidden">{{ fill(baseField, (t - 1) * 3 + b) }}</span>
          <select v-model="bases[(t - 1) * 3 + b - 1]" @change="update">
            <option value="">?</option>
            <option v-for="l in letters" :key="l" :value="l">{{ l }}</option>
          </select>
        </label>
      </div>
    </div>
    <p class="cs-label">{{ aminoLabel }}</p>
    <div class="cs-row">
      <label v-for="n in 3" :key="n" class="cs-amino">
        <span class="cs-hidden">{{ fill(aminoField, n) }}</span>
        <select v-model="aminos[n - 1]" @change="update">
          <option value="">{{ choose }}</option>
          <option v-for="[letter, a] in aminoList" :key="letter" :value="letter">{{ a.code3 }} – {{ a.name }}</option>
        </select>
      </label>
    </div>
    <details>
      <summary>{{ sunTitle }}</summary>
      <div class="cs-sun" tabindex="0" role="region" :aria-label="sunTitle">
        <svg viewBox="-155 -155 310 310" role="img" :aria-label="sunAlt">
          <g v-for="(s, i) in segments" :key="i">
            <path :d="s.path" :class="`cs-ring cs-ring-${s.ring}`" />
            <text
              :x="s.x"
              :y="s.y"
              :class="`cs-text cs-text-${s.ring}`"
              text-anchor="middle"
              dominant-baseline="central"
              :transform="s.ring > 2 ? `rotate(${s.rotate} ${s.x} ${s.y})` : undefined"
            >
              {{ s.label }}
            </text>
          </g>
        </svg>
      </div>
    </details>
  </div>
</template>

<style scoped>
.cs-label {
  margin: 0.75rem 0 0.25rem;
  font-weight: 600;
}
.cs-row,
.cs-template {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1rem;
  margin: 0;
}
.cs-triplet {
  display: flex;
  gap: 0.25rem;
  font-family: monospace;
  font-size: 1.25rem;
  letter-spacing: 0.15em;
}
.cs-field select,
.cs-amino select {
  min-height: 2.75rem;
  min-width: 2.75rem;
  font-size: 1rem;
}
.cs-amino select {
  min-width: 9rem;
}
.cs-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
}
.cs-sun {
  overflow-x: auto;
}
.cs-sun svg {
  display: block;
  width: 100%;
  min-width: 460px;
  max-width: 560px;
  margin: 0.5rem auto;
}
.cs-ring {
  fill: var(--page-surface);
  stroke: var(--page-border);
  stroke-width: 0.6;
}
.cs-ring-1 {
  fill: var(--page-accent);
}
.cs-text {
  fill: var(--page-text);
  font-size: 7px;
}
.cs-text-1 {
  fill: var(--page-on-accent);
  font-size: 16px;
  font-weight: 700;
}
.cs-text-2 {
  font-size: 10px;
  font-weight: 600;
}
.cs-text-4 {
  font-size: 7px;
}
</style>
