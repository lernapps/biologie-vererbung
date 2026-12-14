<script setup lang="ts">
// The code sun as a picture to look at: four rings, read from the inside out. The same segments as in CodeSonne.vue,
// from CodeSonne.ts. It shows and checks nothing; the text for readers without JavaScript is the nojs of its block.
import { sunSegments } from "./CodeSonne.ts";

defineProps<{
  /** Alternative text of the sun. */
  alt: string;
  /** Short caption under the sun. */
  caption: string;
}>();
const segments = sunSegments();
</script>

<template>
  <figure class="cs-ansicht">
    <div class="cs-sun" tabindex="0" role="region" :aria-label="alt">
      <svg viewBox="-155 -155 310 310" role="img" :aria-label="alt">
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
    <figcaption>{{ caption }}</figcaption>
  </figure>
</template>

<style scoped>
.cs-ansicht {
  margin: 1rem 0;
}
.cs-sun {
  overflow-x: auto;
}
.cs-sun svg {
  display: block;
  width: 100%;
  min-width: 460px;
  max-width: 560px;
  margin: 0 auto;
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
</style>
