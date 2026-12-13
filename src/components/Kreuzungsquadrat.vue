<script setup lang="ts">
// Exercise: fill a Punnett square. The parents' alleles stand at the top and at the left, the learner chooses the genotype
// of each of the four fields. Logic in Kreuzungsquadrat.ts. It emits the four genotypes, or undefined while one is missing.
import { computed, ref } from "vue";
import { fill, generate, type Trait } from "./Kreuzungsquadrat.ts";

const props = defineProps<{
  /** The task text with {trait}, {p1} and {p2}. */
  task: string;
  /** The traits a task may use, with the letter of the allele and the two trait names. */
  traits: Trait[];
  /** Label of the first parent, with {p1}. */
  parent1Label: string;
  /** Label of the second parent, with {p2}. */
  parent2Label: string;
  /** Name of a field for screen readers, with {n} for its number. */
  fieldName: string;
  /** Placeholder of an empty field. */
  choose: string;
  /** The messages for the typical mistakes, in the order of about.mistakes. */
  mistakes: string[];
  /** Message for another wrong field, with {n} for the number of the first wrong field. */
  fieldHint: string;
  /** The task number, which the explainer gives. */
  seed: number;
  /** Whether the explainer checked the answer the form gives now. */
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [string[] | undefined] }>();

const current = computed(() => generate(props.seed, props));
const letter = computed(() => props.traits[current.value.trait]?.letter ?? "A");
const gene = (g: string) => g.replace(/A/g, letter.value.toUpperCase()).replace(/a/g, letter.value.toLowerCase());
const options = computed(() => ["AA", "Aa", "aa"].map((g) => ({ value: g, label: gene(g) })));
const fields = ref<string[]>(["", "", "", ""]);
const text = (t: string, n = 0) => fill(t, current.value, props).replace(/\{n\}/g, String(n));

function update(): void {
  emit("answer", fields.value.every((f) => f !== "") ? [...fields.value] : undefined);
}
</script>

<template>
  <div class="kq">
    <p>{{ text(task) }}</p>
    <p class="kq-parent">{{ text(parent1Label) }}</p>
    <p class="kq-parent">{{ text(parent2Label) }}</p>
    <table class="kq-table">
      <thead>
        <tr>
          <td></td>
          <th v-for="j in [0, 1]" :key="j" scope="col">{{ gene(current.parent1[j] as string) }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="i in [0, 1]" :key="i">
          <th scope="row">{{ gene(current.parent2[i] as string) }}</th>
          <td v-for="j in [0, 1]" :key="j">
            <label>
              <span class="kq-hidden">{{ text(fieldName, i * 2 + j + 1) }}</span>
              <select v-model="fields[i * 2 + j]" @change="update">
                <option value="">{{ choose }}</option>
                <option v-for="o in options" :key="o.value" :value="o.value">{{ o.label }}</option>
              </select>
            </label>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.kq-parent {
  margin: 0.25rem 0;
  font-weight: 600;
}
.kq-table {
  border-collapse: collapse;
  margin: 0.75rem 0;
}
.kq-table th,
.kq-table td {
  border: 1px solid var(--page-border);
  padding: 0.5rem;
  text-align: center;
  min-width: 3.5rem;
}
.kq-table th {
  background: var(--page-surface);
  font-family: monospace;
  font-size: 1.25rem;
}
.kq-table select {
  min-height: 2.75rem;
  min-width: 4rem;
  font-size: 1rem;
}
.kq-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
}
</style>
