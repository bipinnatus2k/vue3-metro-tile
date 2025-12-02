<template>
  <div id="app">
    <div>
      <img width="120" height="120" src="https://user-images.githubusercontent.com/6414178/45662644-3a441000-bb35-11e8-8e72-e6ed618a733d.png">
    </div>
    <div class="title">
      Vue Metro Tile
    </div>
    <div class="subtitle">
      *click to animate or drag to rearrange
    </div>

    <div class="grid-layout-container margin-right">
      <grid-layout
                  :layout="layoutLeft"
                  :col-num="6"
                  :colWidth="BASE_LEN"
                  :row-height="BASE_LEN"
                  :is-draggable="true"
                  :is-resizable="false"
                  :is-mirrored="false"
                  :vertical-compact="true"
                  :margin="[0, 0]"
                  :use-css-transforms="true"
      >
        <grid-item v-for="item in layoutLeft"
                   :x="item.x"
                   :y="item.y"
                   :w="item.w"
                   :h="item.h"
                   :i="item.i"
                   :key="item.i">
          <div class="container">
            <MetroTile 
                :width="item.width"
                :height="item.height"
                :length="item.length"
                :rotateX="item.rotateX"
                :faceStyle="item.faceStyle">
              <!-- custom face for each tile in left layout-->
              <template v-slot:front>
                <div v-if="item.i === '0'">
                  <img src="./assets/edge.svg" class="icon" />
                  <div class="tile-label">Microsoft Edge</div>
                </div>
                <div v-else-if="item.i === '1'">
                  <img src="./assets/xbox.svg" class="icon" />
                  <div class="tile-label">Xbox</div>
                </div>
                <div v-else-if="item.i === '2'">
                  <img src="./assets/office.svg" class="icon" />
                  <div class="tile-label">My Office</div>
                </div>
                <div v-else-if="item.i === '3'">
                  <img src="./assets/oneNote.svg" class="icon" />
                  <div class="tile-label">OneNote</div>
                </div>
                <div v-else-if="item.i === '4'">
                  <img src="./assets/powerPoint.svg" class="icon" />
                  <div class="tile-label">PowerPoint</div>
                </div>
                <div v-else-if="item.i === '5'">
                  <img src="./assets/cortana.svg" class="icon" />
                  <div class="tile-label">Cortana</div>
                </div>
                <div v-else-if="item.i === '6'">
                  <div class="calendar">
                    <div class="calendar-week-day">{{weekDay}}</div>
                    <div class="calendar-month-day">{{monthDay}}</div>
                  </div>
                </div>
              </template>
              <template v-slot:front v-if="item.i === '7'">
                <div class="tile-label">
                  Microsoft Store
                </div>
                <img src="https://user-images.githubusercontent.com/6414178/45696034-3fd14280-bb95-11e8-8c45-cd2020fabefc.png" class="store-cover-img" />
                <div class="store-title">
                  Cyberpunk 2077
                </div>
                <div class="store-subtitle">
                    Free&#8314;
                </div>
                <img src="./assets/store.svg" class="store-icon-right" />
              </template>
              <template v-slot:top v-if="item.i === '7'">
                <div class="tile-label">
                  Microsoft Store
                </div>
                <img src="https://user-images.githubusercontent.com/6414178/45696084-56779980-bb95-11e8-87ac-817bf448cd4f.png" class="store-cover-img" />
                <div class="store-title">
                  Half-Life 3: Episode 1
                </div>
                <div class="store-subtitle">
                    Free&#8314;
                </div>
                <img src="./assets/store.svg" class="store-icon-right" />
              </template>
              <template v-slot:bottom v-if="item.i === '7'">
                <div class="tile-label">
                  Microsoft Store
                </div>
                <img src="https://user-images.githubusercontent.com/6414178/45696072-4eb7f500-bb95-11e8-8e7c-ccb0099e5161.png" class="store-cover-img" />
                <div class="store-title">
                  Grand Theft Auto VI
                </div>
                <div class="store-subtitle">
                    Free&#8314;
                </div>
                <img src="./assets/store.svg" class="store-icon-right" />
              </template>
            </MetroTile>
          </div>
        </grid-item>
      </grid-layout>
    </div>

    <div class="grid-layout-container">
      <grid-layout
                  :layout="layoutRight"
                  :col-num="6"
                  :colWidth="BASE_LEN"
                  :row-height="BASE_LEN"
                  :is-draggable="true"
                  :is-resizable="false"
                  :is-mirrored="false"
                  :vertical-compact="true"
                  :margin="[0, 0]"
                  :use-css-transforms="true"
      >
        <grid-item v-for="item in layoutRight"
                   :x="item.x"
                   :y="item.y"
                   :w="item.w"
                   :h="item.h"
                   :i="item.i"
                   :key="item.i">
          <div class="container">
            <MetroTile 
                :width="item.width"
                :height="item.height"
                :length="item.length"
                :rotateX="item.rotateX"
                :faceStyle="item.faceStyle"
                :frontStyle="item.frontStyle"
                :topStyle="item.topStyle"
                :backStyle="item.backStyle"
                :bottomStyle="item.bottomStyle"
                :perspective="item.perspective"
                v-on="item.i === '5' ? {click: redirect} : {}">
              <!-- custom face for each tile in right layout-->
              <template v-slot:front>
                <div v-if="item.i === '0'">
                  <img src="./assets/weather.svg" class="icon" />
                </div>
                <div v-else-if="item.i === '1'">
                  <img src="./assets/settings.svg" class="icon" />
                </div>
                <div v-else-if="item.i === '2'">
                  <img src="./assets/photo.svg" class="icon" />
                </div>
                <div v-else-if="item.i === '3'">
                  <img src="./assets/camera.svg" class="icon" />
                </div>
                <div v-else-if="item.i === '4'">
                  <div class="tile-label">Excel</div>
                  <img src="./assets/excel.svg" class="icon" />
                </div>
                <div v-else-if="item.i === '5'">
                  <div class="tile-label">View Source on GitHub</div>
                  <img src="./assets/github.svg" class="icon" />
                </div>
                <div v-else-if="item.i === '6'">
                  <div class="tile-label">Vue</div>
                  <img src="https://user-images.githubusercontent.com/6414178/45696077-51b2e580-bb95-11e8-91ab-097cc1d1b89d.png" class="image" />
                </div>
                <div v-else-if="item.i === '7'">
                  <div class="tile-label">Groove Music</div>
                  <img src="./assets/groove.svg" class="icon" />
                </div>
                <div v-else-if="item.i === '8'">
                  <div class="tile-label">Google Chrome</div>
                  <img src="./assets/chrome.svg" class="icon" />
                </div>
                <div v-else-if="item.i === '9'">
                  <div class="tile-label">Access</div>
                  <img src="./assets/access.svg" class="icon" />
                </div>
              </template>
              <template v-slot:top v-if="item.i === '6'">
                <div class="tile-label">Angular</div>
                <img src="./assets/angular.png" class="image" />
              </template>
            </MetroTile>
          </div>
        </grid-item>
      </grid-layout>
    </div>
  </div>
</template>

<script>
import MetroTile from './components/MetroTile.vue'
import { GridLayout, GridItem } from 'vue3-grid-layout'

const BASE_LEN = 65;
const MARGIN = 3;
const REPO_URL = 'https://github.com/yuanfux/vue-metro-tile';

export default {
  name: 'app',
  components: {
    MetroTile,
    GridLayout,
    GridItem,
  },
  data: () => ({
    BASE_LEN,
    layoutLeft: [
      {
        x: 0,
        y: 0,
        w: 4,
        h: 2,
        i: "0",
        width: BASE_LEN*4 - MARGIN*2,
        height: BASE_LEN*2 - MARGIN*2,
        rotateX: 0,
        faceStyle: {
          'background-color': '#1E90FF'
        }
       },
      {
        x: 2,
        y: 2,
        w: 4,
        h: 2,
        i: "1",
        width: BASE_LEN*4 - MARGIN*2,
        height: BASE_LEN*2 - MARGIN*2,
        rotateX: 0,
        faceStyle: {
          'background-color': '#228b22'
        }
      },
      {
        x: 0,
        y: 4,
        w: 4,
        h: 2,
        i: "2",
        width: BASE_LEN*4 - MARGIN*2,
        height: BASE_LEN*2 - MARGIN*2,
        rotateX: 0,
        faceStyle: {
          'background-color': '#ff4500'
        }
      },
      {
        x: 4,
        y: 0,
        w: 2,
        h: 2,
        i: "3",
        width: BASE_LEN*2 - MARGIN*2,
        height: BASE_LEN*2 - MARGIN*2,
        rotateX: 0,
        faceStyle: {
          'background-color': '#9400d3'
        }
      },
      {
        x: 4,
        y: 4,
        w: 2,
        h: 2,
        i: "4",
        width: BASE_LEN*2 - MARGIN*2,
        height: BASE_LEN*2 - MARGIN*2,
        rotateX: 0,
        faceStyle: {
          'background-color': '#ffa07a'
        }
      },
      {
        x: 0,
        y: 2,
        w: 2,
        h: 2,
        i: "5",
        width: BASE_LEN*2 - MARGIN*2,
        height: BASE_LEN*2 - MARGIN*2,
        rotateX: 0,
        faceStyle: {
          'background-color': '#1E90FF'
        }
      },
      {
        x: 0,
        y: 6,
        w: 2,
        h: 2,
        i: "6",
        width: BASE_LEN*2 - MARGIN*2,
        height: BASE_LEN*2 - MARGIN*2,
        rotateX: 0,
        faceStyle: {
          'background-color': '#1E90FF'
        }
      },
      {
        x: 2,
        y: 6,
        w: 4,
        h: 2,
        i: "7",
        width: BASE_LEN*4 - MARGIN*2,
        height: BASE_LEN*2 - MARGIN*2,
        rotateX: 0,
        faceStyle: {
          'background-color': '#1E90FF'
        }
      }
    ],
    layoutRight: [
      {
        x: 0,
        y: 0,
        w: 1,
        h: 1,
        i: "0",
        width: BASE_LEN - MARGIN*2,
        height: BASE_LEN - MARGIN*2,
        rotateX: 0,
        faceStyle: {
          'background-color': '#1E90FF'
        }
      },
      {
        x: 1,
        y: 0,
        w: 1,
        h: 1,
        i: "1",
        width: BASE_LEN - MARGIN*2,
        height: BASE_LEN - MARGIN*2,
        rotateX: 0,
        faceStyle: {
          'background-color': '#1E90FF'
        }
      },
      {
        x: 1,
        y: 1,
        w: 1,
        h: 1,
        i: "2",
        width: BASE_LEN - MARGIN*2,
        height: BASE_LEN - MARGIN*2,
        rotateX: 0,
        faceStyle: {
          'background-color': '#1E90FF'
        }
      },
      {
        x: 0,
        y: 1,
        w: 1,
        h: 1,
        i: "3",
        width: BASE_LEN - MARGIN*2,
        height: BASE_LEN - MARGIN*2,
        rotateX: 0,
        faceStyle: {
          'background-color': '#1E90FF'
        }
      },
      {
        x: 2,
        y: 0,
        w: 4,
        h: 2,
        i: "4",
        width: BASE_LEN*4 - MARGIN*2,
        height: BASE_LEN*2 - MARGIN*2,
        rotateX: 0,
        faceStyle: {
          'background-color': '#3cb371'
        }
      },
      {
        x: 0,
        y: 2,
        w: 4,
        h: 4,
        i: "5",
        width: BASE_LEN*4 - MARGIN*2,
        height: BASE_LEN*4 - MARGIN*2,
        rotateX: 0,
        faceStyle: {
          'background-color': '#000'
        }
      },
      {
        x: 4,
        y: 2,
        w: 2,
        h: 2,
        i: "6",
        width: BASE_LEN*2 - MARGIN*2,
        height: BASE_LEN*2 - MARGIN*2,
        rotateX: 0,
        frontStyle: {
          'background-color': '#8a2be2'
        },
        topStyle: {
          'background-color': '#1E90FF'
        },
        backStyle: {
          'background-color': 'yellow'
        },
        bottomStyle: {
          'background-color': 'green'
        },
        perspective: 0
      },
      {
        x: 4,
        y: 4,
        w: 2,
        h: 2,
        i: "7",
        width: BASE_LEN*2 - MARGIN*2,
        height: BASE_LEN*2 - MARGIN*2,
        rotateX: 0,
        faceStyle: {
          'background-color': '#4169e1'
        }
      },
      {
        x: 0,
        y: 6,
        w: 4,
        h: 2,
        i: "8",
        width: BASE_LEN*4 - MARGIN*2,
        height: BASE_LEN*2 - MARGIN*2,
        rotateX: 0,
        faceStyle: {
          'background-color': '#4169e1'
        }
      },
      {
        x: 4,
        y: 6,
        w: 2,
        h: 2,
        i: "9",
        width: BASE_LEN*2 - MARGIN*2,
        height: BASE_LEN*2 - MARGIN*2,
        rotateX: 0,
        faceStyle: {
          'background-color': '#cd5c5c'
        }
      }
    ],
    weekDay: (() => {
      const weekDayMap = {
        0: 'Sunday',
        1: 'Monday',
        2: 'Tuesday',
        3: 'Wednesday',
        4: 'Thursday',
        5: 'Friday',
        6: 'Saturday'
      }
      return weekDayMap[new Date().getDay()];
    })(),
    monthDay: (() => {
      return new Date().getDate();
    })(),
    rotateIndex1: 0,  
    rotateArray1: [-90, 90, 90, -90],  
    rotateIndex2: 0,  
    rotateArray2: [-90, 90],
  }),
  methods: {
    setRotateX(layoutItem, rotateIndexName, rotateArray) {
      layoutItem.rotateX += rotateArray[this[rotateIndexName] % rotateArray.length];
      this[rotateIndexName] += 1;
    },
    redirect() {
      window.open(REPO_URL, '_blank');
      // window.location.href = REPO_URL;
    }
  },
  mounted() {
    this.interval1 = setInterval(
      () => {
        this.setRotateX(this.layoutLeft[7], 'rotateIndex1', this.rotateArray1);
      }, 3000);
    this.interval2 = setInterval(
      () => {
        this.setRotateX(this.layoutRight[6], 'rotateIndex2', this.rotateArray2);
      }, 5000);
  },
  beforeUnmount() {
    clearInterval(this.interval1);
    clearInterval(this.interval2);
  }
}
</script>

<style>
#app {
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  width: 100vw;
  height: 100vh;
  text-align: center;
}

body {
  background: radial-gradient(circle, rgba(61,82,108,1) 0%, rgba(29,50,75,1) 100%);
}

.title {
  font-family: "Segoe UI", Frutiger, "Frutiger Linotype", "Dejavu Sans", "Helvetica Neue", Arial, sans-serif;
  font-size: 20px;
  font-weight: 500;
  padding: 0 0 10px 0;
  color: #fff;
}

.subtitle {
  font-family: "Segoe UI", Frutiger, "Frutiger Linotype", "Dejavu Sans", "Helvetica Neue", Arial, sans-serif;
  font-size: 17px;
  font-weight: 500;
  padding-bottom: 30px;
  color: #fff;
}

.grid-layout-container {
  display: inline-block;
  width: 390px;
  height: 100%;
}

.margin-right {
  margin-right: 17px
}

.container {
  margin: 3px;
  width: calc(100% - 6px);
  height: calc(100% - 6px);
}

.icon {
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  bottom: 0;
  margin: auto;
}

.image {
  position: absolute;
  width: 50px;
  height: 50px;
  left: 0;
  right: 0;
  top: 0;
  bottom: 0;
  margin: auto;
}

.store-icon-right {
  position: absolute;
  right: 5px;
  bottom: 5px;
  margin: auto;
}

.store-cover-img {
  position: absolute;
  left: 8px;
  top: 10px;
  height: 50px;
  width: 50px;
}

.store-title {
  font-family: "Segoe UI", Frutiger, "Frutiger Linotype", "Dejavu Sans", "Helvetica Neue", Arial, sans-serif;
  font-size: 17px;
  font-weight: 400;
  color: #fff;
  position: absolute;
  top: 10px;
  left: 65px;
}

.store-subtitle {
  font-family: "Segoe UI", Frutiger, "Frutiger Linotype", "Dejavu Sans", "Helvetica Neue", Arial, sans-serif;
  font-size: 14px;
  font-weight: 400;
  color: rgba(255, 255, 255, 0.5);
  position: absolute;
  top: 35px;
  left: 65px;
}

.tile-label {
  font-family: "Segoe UI", Frutiger, "Frutiger Linotype", "Dejavu Sans", "Helvetica Neue", Arial, sans-serif;
  font-size: 14px;
  font-weight: 500;
  color: #fff;
  position: absolute;
  left: 8px;
  bottom: 5px;
}

.vue-grid-item.vue-grid-placeholder {
  background-color: transparent !important;
}

.calendar {
  width: 100%;
  height: 100%;
  position: absolute;
  text-align: center;
  font-family: "Segoe UI", Frutiger, "Frutiger Linotype", "Dejavu Sans", "Helvetica Neue", Arial, sans-serif;
  color: #fff;
}
.calendar .calendar-week-day {
  margin-top: 20px;
  font-size: 14px;
  font-weight: 500;
}

.calendar .calendar-month-day {
  margin-top: 15px;
  font-size: 30px;
  transform: scale(1.75);
}

</style>
