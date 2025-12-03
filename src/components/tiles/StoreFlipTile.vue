<template>
  <MetroTile
    :width="width"
    :height="height"
    :rotateX="rotateX"
    :faceStyle="{ 'background-color': faceColor }"
    v-bind="$attrs"
    @click="$emit('click', $event)"
    @dblclick="$emit('dblclick', $event)"
    @contextmenu="$emit('contextmenu', $event)"
  >
    <template #front>
      <div class="tile-label">Microsoft Store</div>
      <img :src="frontImg" class="store-cover-img" />
      <div class="store-title">{{ frontTitle }}</div>
      <div class="store-subtitle">{{ frontSubtitle }}</div>
      <StoreIcon class="store-icon-right" style="fill: white" />
    </template>
    <template #top>
      <div class="tile-label">Microsoft Store</div>
      <img :src="topImg" class="store-cover-img" />
      <div class="store-title">{{ topTitle }}</div>
      <div class="store-subtitle">{{ topSubtitle }}</div>
      <StoreIcon class="store-icon-right" style="fill: white" />
    </template>
    <template #bottom>
      <div class="tile-label">Microsoft Store</div>
      <img :src="bottomImg" class="store-cover-img" />
      <div class="store-title">{{ bottomTitle }}</div>
      <div class="store-subtitle">{{ bottomSubtitle }}</div>
      <StoreIcon class="store-icon-right" style="fill: white" />
    </template>
  </MetroTile>
</template>

<script>
import MetroTile from '../MetroTile.vue'
import StoreIcon from '../../assets/store.svg'

export default {
  name: 'StoreFlipTile',
  components: { MetroTile, StoreIcon },
  inheritAttrs: false,
  emits: ['click','dblclick','contextmenu'],
  props: {
    width: { type: Number, required: true },
    height: { type: Number, required: true },
    rotateX: { type: Number, default: 0 },
    faceColor: { type: String, default: '#1E90FF' },
    frontImg: { type: String, required: true },
    frontTitle: { type: String, required: true },
    frontSubtitle: { type: String, default: 'Free⁺' },
    topImg: { type: String, required: true },
    topTitle: { type: String, required: true },
    topSubtitle: { type: String, default: 'Free⁺' },
    bottomImg: { type: String, required: true },
    bottomTitle: { type: String, required: true },
    bottomSubtitle: { type: String, default: 'Free⁺' }
  }
}
</script>

<style>
</style>
