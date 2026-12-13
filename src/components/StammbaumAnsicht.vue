<script setup lang="ts">
// A family tree as a picture: squares for men, circles for women, filled when the person shows the trait. Generations
// in rows, children below their parents. The family comes from Stammbaum.ts. It shows only; the text for readers
// without JavaScript is the nojs of its block.
import { computed } from "vue";
import { FAMILIES, SYMBOL, layout } from "./Stammbaum.ts";

const props = defineProps<{
  /** The number of the family, 0 to 2. */
  family: number;
  /** Alternative text of the tree. */
  alt: string;
  /** Caption under the tree. */
  caption: string;
}>();
const data = computed(() => layout((FAMILIES[props.family] ?? FAMILIES[0]!).persons));
</script>

<template>
  <figure class="sb-ansicht">
    <svg :viewBox="`0 0 ${data.width} ${data.height}`" role="img" :aria-label="alt" class="sb-svg">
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
    <figcaption>{{ caption }}</figcaption>
  </figure>
</template>

<style scoped>
.sb-ansicht {
  margin: 1rem 0;
}
.sb-svg {
  display: block;
  width: 100%;
  max-width: 28rem;
  margin: 0 auto;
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
</style>
