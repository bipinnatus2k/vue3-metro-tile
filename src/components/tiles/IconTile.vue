<template>
  <MetroTile
    :width="width"
    :height="height"
    :rotateX="rotateX"
    :faceStyle="{ 'background-color': faceColor }"
  >
    <template #front>
      <component :is="icon" class="icon" :style="iconStyle" />
      <div v-if="label" class="tile-label">{{ label }}</div>
    </template>
  </MetroTile>
</template>

<script>
import MetroTile from '../MetroTile.vue'

export default {
  name: 'IconTile',
  components: { MetroTile },
  props: {
    width: { type: Number, required: true },
    height: { type: Number, required: true },
    label: { type: String, default: '' },
    icon: { type: [Object, Function], required: true },
    faceColor: { type: String, default: '#1E90FF' },
    rotateX: { type: Number, default: 0 },
    iconFill: { type: String, default: '' }
  },
  computed: {
    iconStyle() {
      return this.iconFill ? { fill: this.iconFill } : {}
    }
  }
}
</script>

<style>
</style>

