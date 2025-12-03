<template>
  <div class="grid-layout-container" :class="containerClass">
    <GridLayout
      :layout="layoutState"
      :col-num="colNum"
      :colWidth="colWidth"
      :row-height="rowHeight"
      :is-draggable="isDraggable"
      :is-resizable="isResizable"
      :is-mirrored="isMirrored"
      :vertical-compact="verticalCompact"
      :margin="layoutMargin"
      :use-css-transforms="useCssTransforms"
      @layout-updated="onLayoutUpdated"
    >
      <GridItem
        v-for="item in tiles"
        :key="item.i"
        :x="layoutMap[item.i] ? layoutMap[item.i].x : item.x"
        :y="layoutMap[item.i] ? layoutMap[item.i].y : item.y"
        :w="layoutMap[item.i] ? layoutMap[item.i].w : item.w"
        :h="layoutMap[item.i] ? layoutMap[item.i].h : item.h"
        :i="item.i"
      >
        <div class="container">
          <component
            :is="item.component"
            :width="computeWidth(item.w)"
            :height="computeHeight(item.h)"
            v-bind="item.props || {}"
            v-on="item.on || {}"
          />
        </div>
      </GridItem>
    </GridLayout>
  </div>
  
  
</template>

<script>
import { GridLayout, GridItem } from 'vue3-grid-layout'

const INNER_MARGIN = 3

export default {
  name: 'MetroTileLayout',
  components: { GridLayout, GridItem },
  props: {
    tiles: { type: Array, required: true },
    colNum: { type: Number, default: 6 },
    colWidth: { type: Number, default: 65 },
    rowHeight: { type: Number, default: 65 },
    isDraggable: { type: Boolean, default: true },
    isResizable: { type: Boolean, default: false },
    isMirrored: { type: Boolean, default: false },
    verticalCompact: { type: Boolean, default: true },
    layoutMargin: { type: Array, default: () => [0, 0] },
    useCssTransforms: { type: Boolean, default: true },
    containerClass: { type: String, default: '' }
  },
  data() {
    return {
      layoutState: (this.tiles || []).map(t => ({ x: t.x, y: t.y, w: t.w, h: t.h, i: t.i }))
    }
  },
  computed: {
    layoutMap() {
      const map = {}
      for (const it of this.layoutState) map[it.i] = it
      return map
    }
  },
  methods: {
    computeWidth(w) {
      return w * this.colWidth - INNER_MARGIN * 2
    },
    computeHeight(h) {
      return h * this.rowHeight - INNER_MARGIN * 2
    },
    onLayoutUpdated(newLayout) {
      this.layoutState = newLayout
      this.$emit('layout-updated', newLayout)
    }
  }
}
</script>

<style>
/* 复用 App.vue 中的 .grid-layout-container 与 .container 样式 */
</style>
