<script setup lang="ts">
// A schematic human karyogram as a picture: the chromosomes of one cell as rods, ordered by number, with the sex
// chromosomes at the end. The karyotype comes from Karyogramm.ts. It shows only; the text for readers without
// JavaScript is the nojs of its block.
import { computed } from "vue";
import { KARYOTYPES, ROD_WIDTH, layout } from "./Karyogramm.ts";

const props = defineProps<{
  /** The number of the karyotype, 0 to 3: woman, man, woman with trisomy 21, man with trisomy 21. */
  karyotype: number;
  /** Alternative text of the karyogram. */
  alt: string;
  /** Caption under the karyogram. */
  caption: string;
}>();
const data = computed(() => layout(KARYOTYPES[props.karyotype] ?? KARYOTYPES[0]!));
</script>

<template>
  <figure class="kg-ansicht">
    <svg :viewBox="`0 0 ${data.width} ${data.height}`" role="img" :aria-label="alt" class="kg-svg">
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
    <figcaption>{{ caption }}</figcaption>
  </figure>
</template>

<style scoped>
.kg-ansicht {
  margin: 1rem 0;
}
.kg-svg {
  display: block;
  width: 100%;
  max-width: 34rem;
  margin: 0 auto;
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
</style>
