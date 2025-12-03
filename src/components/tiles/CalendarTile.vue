<template>
  <MetroTile
    :width="width"
    :height="height"
    :rotateX="0"
    :faceStyle="{ 'background-color': faceColor }"
    v-bind="$attrs"
    @click="$emit('click', $event)"
    @dblclick="$emit('dblclick', $event)"
    @contextmenu="$emit('contextmenu', $event)"
  >
    <template #front>
      <div class="calendar">
        <div class="calendar-week-day">{{ weekDay }}</div>
        <div class="calendar-month-day">{{ monthDay }}</div>
      </div>
    </template>
  </MetroTile>
</template>

<script>
import MetroTile from '../MetroTile.vue'

const weekDayMap = {
  0: 'Sunday',
  1: 'Monday',
  2: 'Tuesday',
  3: 'Wednesday',
  4: 'Thursday',
  5: 'Friday',
  6: 'Saturday'
}

export default {
  name: 'CalendarTile',
  components: { MetroTile },
  inheritAttrs: false,
  emits: ['click','dblclick','contextmenu'],
  props: {
    width: { type: Number, required: true },
    height: { type: Number, required: true },
    faceColor: { type: String, default: '#1E90FF' }
  },
  data() {
    return {
      weekDay: weekDayMap[new Date().getDay()],
      monthDay: new Date().getDate()
    }
  }
}
</script>

<style>
</style>
