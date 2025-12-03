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

    <MetroTileLayout
      class="grid-layout-container margin-right"
      :tiles="tilesLeft"
      :col-num="6"
      :colWidth="BASE_LEN"
      :row-height="BASE_LEN"
    />

    <MetroTileLayout
      class="grid-layout-container"
      :tiles="tilesRight"
      :col-num="6"
      :colWidth="BASE_LEN"
      :row-height="BASE_LEN"
    />
  </div>
</template>

<script>
import MetroTile from './components/MetroTile.vue'
import MetroTileLayout from './components/MetroTileLayout.vue'
import IconTile from './components/tiles/IconTile.vue'
import CalendarTile from './components/tiles/CalendarTile.vue'
import StoreFlipTile from './components/tiles/StoreFlipTile.vue'
import ImageFlipTile from './components/tiles/ImageFlipTile.vue'
import EdgeIcon from './assets/edge.svg'
import XboxIcon from './assets/xbox.svg'
import OfficeIcon from './assets/office.svg'
import OneNoteIcon from './assets/oneNote.svg'
import PowerPointIcon from './assets/powerPoint.svg'
import CortanaIcon from './assets/cortana.svg'
import StoreIcon from './assets/store.svg'
import WeatherIcon from './assets/weather.svg'
import SettingsIcon from './assets/settings.svg'
import PhotoIcon from './assets/photo.svg'
import CameraIcon from './assets/camera.svg'
import ExcelIcon from './assets/excel.svg'
import GithubIcon from './assets/github.svg'
import GrooveIcon from './assets/groove.svg'
import ChromeIcon from './assets/chrome.svg'
import AccessIcon from './assets/access.svg'
import angularPng from './assets/angular.png'

const BASE_LEN = 65;
const MARGIN = 3;
const REPO_URL = 'https://github.com/yuanfux/vue-metro-tile';

export default {
  name: 'app',
  components: {
    MetroTile,
    MetroTileLayout,
    IconTile,
    CalendarTile,
    StoreFlipTile,
    ImageFlipTile,
    EdgeIcon,
    XboxIcon,
    OfficeIcon,
    OneNoteIcon,
    PowerPointIcon,
    CortanaIcon,
    StoreIcon,
    WeatherIcon,
    SettingsIcon,
    PhotoIcon,
    CameraIcon,
    ExcelIcon,
    GithubIcon,
    GrooveIcon,
    ChromeIcon,
    AccessIcon
  },
  data: () => ({
    BASE_LEN,
    tilesLeft: [
      { x: 0, y: 0, w: 4, h: 2, i: 'L0', component: IconTile, props: { label: 'Microsoft Edge', icon: EdgeIcon, faceColor: '#1E90FF' } },
      { x: 2, y: 2, w: 4, h: 2, i: 'L1', component: IconTile, props: { label: 'Xbox', icon: XboxIcon, faceColor: '#228b22' } },
      { x: 0, y: 4, w: 4, h: 2, i: 'L2', component: IconTile, props: { label: 'My Office', icon: OfficeIcon, faceColor: '#ff4500' } },
      { x: 4, y: 0, w: 2, h: 2, i: 'L3', component: IconTile, props: { label: 'OneNote', icon: OneNoteIcon, faceColor: '#9400d3' } },
      { x: 4, y: 4, w: 2, h: 2, i: 'L4', component: IconTile, props: { label: 'PowerPoint', icon: PowerPointIcon, faceColor: '#ffa07a' } },
      { x: 0, y: 2, w: 2, h: 2, i: 'L5', component: IconTile, props: { label: 'Cortana', icon: CortanaIcon, faceColor: '#1E90FF' } },
      { x: 0, y: 6, w: 2, h: 2, i: 'L6', component: CalendarTile, props: { faceColor: '#1E90FF' } },
      { x: 2, y: 6, w: 4, h: 2, i: 'L7', component: StoreFlipTile, props: {
        rotateX: 0,
        faceColor: '#1E90FF',
        frontImg: 'https://user-images.githubusercontent.com/6414178/45696034-3fd14280-bb95-11e8-8c45-cd2020fabefc.png',
        frontTitle: 'Cyberpunk 2077',
        frontSubtitle: 'Free⁺',
        topImg: 'https://user-images.githubusercontent.com/6414178/45696084-56779980-bb95-11e8-87ac-817bf448cd4f.png',
        topTitle: 'Half-Life 3: Episode 1',
        topSubtitle: 'Free⁺',
        bottomImg: 'https://user-images.githubusercontent.com/6414178/45696072-4eb7f500-bb95-11e8-8e7c-ccb0099e5161.png',
        bottomTitle: 'Grand Theft Auto VI',
        bottomSubtitle: 'Free⁺'
      } }
    ],
    tilesRight: [
      { x: 0, y: 0, w: 1, h: 1, i: 'R0', component: IconTile, props: { icon: WeatherIcon, faceColor: '#1E90FF' } },
      { x: 1, y: 0, w: 1, h: 1, i: 'R1', component: IconTile, props: { icon: SettingsIcon, faceColor: '#1E90FF' } },
      { x: 1, y: 1, w: 1, h: 1, i: 'R2', component: IconTile, props: { icon: PhotoIcon, faceColor: '#1E90FF' } },
      { x: 0, y: 1, w: 1, h: 1, i: 'R3', component: IconTile, props: { icon: CameraIcon, faceColor: '#1E90FF' } },
      { x: 2, y: 0, w: 4, h: 2, i: 'R4', component: IconTile, props: { label: 'Excel', icon: ExcelIcon, faceColor: '#3cb371' } },
      { x: 0, y: 2, w: 4, h: 4, i: 'R5', component: IconTile, props: { label: 'View Source on GitHub', icon: GithubIcon, faceColor: '#000' }, on: { click: () => window.open(REPO_URL, '_blank') } },
      { x: 4, y: 2, w: 2, h: 2, i: 'R6', component: ImageFlipTile, props: {
        rotateX: 0,
        frontLabel: 'Vue',
        frontImg: 'https://user-images.githubusercontent.com/6414178/45696077-51b2e580-bb95-11e8-91ab-097cc1d1b89d.png',
        topLabel: 'Angular',
        topImg: angularPng,
        frontStyle: { 'background-color': '#8a2be2' },
        topStyle: { 'background-color': '#1E90FF' },
        backStyle: { 'background-color': 'yellow' },
        bottomStyle: { 'background-color': 'green' },
        perspective: 0
      } },
      { x: 4, y: 4, w: 2, h: 2, i: 'R7', component: IconTile, props: { label: 'Groove Music', icon: GrooveIcon, faceColor: '#4169e1' } },
      { x: 0, y: 6, w: 4, h: 2, i: 'R8', component: IconTile, props: { label: 'Google Chrome', icon: ChromeIcon, faceColor: '#4169e1' } },
      { x: 4, y: 6, w: 2, h: 2, i: 'R9', component: IconTile, props: { label: 'Access', icon: AccessIcon, faceColor: '#cd5c5c' } }
    ],
    rotateIndex1: 0,  
    rotateArray1: [-90, 90, 90, -90],  
    rotateIndex2: 0,  
    rotateArray2: [-90, 90],
  }),
  methods: {
    setRotateX(tileId, listName, rotateIndexName, rotateArray) {
      const list = this[listName]
      const target = list.find(t => t.i === tileId)
      if (target && target.props) {
        target.props.rotateX = (target.props.rotateX || 0) + rotateArray[this[rotateIndexName] % rotateArray.length]
        this[rotateIndexName] += 1
      }
    },
    redirect() {
      window.open(REPO_URL, '_blank');
      // window.location.href = REPO_URL;
    },
    getTileActionMaps() {
      const click = {
        L0: () => window.open('https://www.microsoft.com/edge', '_blank'),
        L1: () => window.open('https://www.xbox.com/', '_blank'),
        L2: () => window.open('https://www.office.com/', '_blank'),
        L3: () => window.open('https://www.onenote.com/', '_blank'),
        L4: () => window.open('https://www.microsoft.com/microsoft-365/powerpoint', '_blank'),
        L5: () => window.open('https://www.bing.com/', '_blank'),
        L6: () => alert(`Today is ${new Date().toDateString()}`),
        L7: () => this.setRotateX('L7', 'tilesLeft', 'rotateIndex1', this.rotateArray1),
        R0: () => window.open('https://www.weather.com/', '_blank'),
        R1: () => window.open('https://support.microsoft.com/windows', '_blank'),
        R2: () => window.open('https://unsplash.com/', '_blank'),
        R3: () => window.open('https://learn.microsoft.com/windows/camera/', '_blank'),
        R4: () => window.open('https://www.microsoft.com/microsoft-365/excel', '_blank'),
        R5: () => window.open(REPO_URL, '_blank'),
        R6: () => this.setRotateX('R6', 'tilesRight', 'rotateIndex2', this.rotateArray2),
        R7: () => window.open('https://www.microsoft.com/store/', '_blank'),
        R8: () => window.open('https://www.google.com/chrome/', '_blank'),
        R9: () => window.open('https://www.microsoft.com/microsoft-365/access', '_blank')
      }
      const dblclick = {
        L0: () => this.setRotateX('L0', 'tilesLeft', 'rotateIndex1', [-90,-90]),
        L1: () => this.setRotateX('L1', 'tilesLeft', 'rotateIndex1', [-90,-90]),
        L2: () => this.setRotateX('L2', 'tilesLeft', 'rotateIndex1', [-90,-90]),
        L3: () => this.setRotateX('L3', 'tilesLeft', 'rotateIndex1', [-90,-90]),
        L4: () => this.setRotateX('L4', 'tilesLeft', 'rotateIndex1', [-90,-90]),
        L5: () => this.setRotateX('L5', 'tilesLeft', 'rotateIndex1', [-90,-90]),
        L6: () => alert('Calendar opened'),
        L7: () => { this.setRotateX('L7', 'tilesLeft', 'rotateIndex1', this.rotateArray1); this.setRotateX('L7', 'tilesLeft', 'rotateIndex1', this.rotateArray1); },
        R0: () => this.setRotateX('R0', 'tilesRight', 'rotateIndex2', [-90,-90]),
        R1: () => this.setRotateX('R1', 'tilesRight', 'rotateIndex2', [-90,-90]),
        R2: () => this.setRotateX('R2', 'tilesRight', 'rotateIndex2', [-90,-90]),
        R3: () => this.setRotateX('R3', 'tilesRight', 'rotateIndex2', [-90,-90]),
        R4: () => alert('Excel tile action'),
        R5: () => window.open(REPO_URL, '_blank'),
        R6: () => { this.setRotateX('R6', 'tilesRight', 'rotateIndex2', this.rotateArray2); this.setRotateX('R6', 'tilesRight', 'rotateIndex2', this.rotateArray2); },
        R7: () => alert('Groove Music tile action'),
        R8: () => alert('Chrome tile action'),
        R9: () => alert('Access tile action')
      }
      const contextmenu = {
        L0: () => alert('Edge context menu'),
        L1: () => alert('Xbox context menu'),
        L2: () => alert('Office context menu'),
        L3: () => alert('OneNote context menu'),
        L4: () => alert('PowerPoint context menu'),
        L5: () => alert('Cortana context menu'),
        L6: () => alert('Calendar context menu'),
        L7: () => alert('Store context menu'),
        R0: () => alert('Weather context menu'),
        R1: () => alert('Settings context menu'),
        R2: () => alert('Photo context menu'),
        R3: () => alert('Camera context menu'),
        R4: () => alert('Excel context menu'),
        R5: () => alert('Github context menu'),
        R6: () => alert('Frameworks flip tile context menu'),
        R7: () => alert('Groove Music context menu'),
        R8: () => alert('Chrome context menu'),
        R9: () => alert('Access context menu')
      }
      return { click, dblclick, contextmenu }
    },
    applyClickHandlers() {
      const { click, dblclick, contextmenu } = this.getTileActionMaps()
      this.tilesLeft = this.tilesLeft.map(t => ({
        ...t,
        on: {
          click: click[t.i] || (() => this.setRotateX(t.i, 'tilesLeft', 'rotateIndex1', [-90])),
          dblclick: dblclick[t.i] || (() => this.setRotateX(t.i, 'tilesLeft', 'rotateIndex1', [-90,-90])),
          contextmenu: contextmenu[t.i] || (() => alert(`${t.i} context menu`))
        }
      }))
      this.tilesRight = this.tilesRight.map(t => ({
        ...t,
        on: {
          click: click[t.i] || (() => this.setRotateX(t.i, 'tilesRight', 'rotateIndex2', [-90])),
          dblclick: dblclick[t.i] || (() => this.setRotateX(t.i, 'tilesRight', 'rotateIndex2', [-90,-90])),
          contextmenu: contextmenu[t.i] || (() => alert(`${t.i} context menu`))
        }
      }))
    }
  },
  mounted() {
    this.applyClickHandlers()
    this.interval1 = setInterval(
      () => {
        this.setRotateX('L7', 'tilesLeft', 'rotateIndex1', this.rotateArray1);
      }, 3000);
    this.interval2 = setInterval(
      () => {
        this.setRotateX('R6', 'tilesRight', 'rotateIndex2', this.rotateArray2);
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
