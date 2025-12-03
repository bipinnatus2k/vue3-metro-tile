<template>
  <MetroTile
    :width="width"
    :height="height"
    :rotateX="rotateX"
    :frontStyle="frontStyle"
    :topStyle="topStyle"
    :backStyle="backStyle"
    :bottomStyle="bottomStyle"
    :perspective="perspective"
    v-bind="$attrs"
    @click="$emit('click', $event)"
    @dblclick="$emit('dblclick', $event)"
    @contextmenu="$emit('contextmenu', $event)"
  >
    <template #front>
      <div class="tile-label">{{ frontLabel }}</div>
      <img :src="frontImg" class="image" />
    </template>
    <template #top>
      <div class="tile-label">{{ topLabel }}</div>
      <img :src="topImg" class="image" />
    </template>
  </MetroTile>
</template>

<script>
import MetroTile from '../MetroTile.vue'

export default {
  name: 'ImageFlipTile',
  components: { MetroTile },
  inheritAttrs: false,
  emits: ['click','dblclick','contextmenu'],
  props: {
    width: { type: Number, required: true },
    height: { type: Number, required: true },
    rotateX: { type: Number, default: 0 },
    frontLabel: { type: String, required: true },
    frontImg: { type: String, required: true },
    topLabel: { type: String, required: true },
    topImg: { type: String, required: true },
    frontStyle: { type: Object, default: () => ({ 'background-color': '#8a2be2' }) },
    topStyle: { type: Object, default: () => ({ 'background-color': '#1E90FF' }) },
    backStyle: { type: Object, default: () => ({ 'background-color': 'yellow' }) },
    bottomStyle: { type: Object, default: () => ({ 'background-color': 'green' }) },
    perspective: { type: Number, default: 0 }
  }
}
</script>

<style>
</style>
