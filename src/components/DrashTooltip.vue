<template>
  <Tooltip :position="position" :show="showInitially" ref="tooltip" :id="term" 
    @show="shouldTrack ? $root.$emit('track', 'exposed-drash', {term}) : null">
    <slot></slot>
    <template #content>
      <div v-if="imageValue" class="popover-image" :style="{
        'background-image': `url(./img/${imageValue[0]})`,
        'width': `${imageValue[1]}px`,
        'height': `${imageValue[2]}px`,
        }"></div>
      <div v-if="textValue">{{textValue}}</div>
    </template>
  </Tooltip>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import Tooltip from '@/components/Tooltip.vue'
import {drash} from '@/data/jsons'
import {isTermDrashText, isTermDrashImage} from '@/data/pardes/drash'

export default defineComponent({
  name      : 'DrashTooltip',
  props     : {
    term : {
      type    : String,
      required: true,
    },
    position: {
      type   : String,
      required: false,
    },
    showInitially: {
      type   : Boolean,
      required: false,
    },
    shouldTrack: {
      type   : Boolean,
      required: false,
    },
  },
  computed  : {
    imageValue() {
      return isTermDrashImage(this.term) ? drash.data[this.term] : null
    },
    textValue() {
      return isTermDrashText(this.term) ? drash.data[this.term] : null
    },
  },
  emits: ['track'],
  components: {
    Tooltip,
  },
})
</script>

<style scoped lang="scss">
.popover-image {
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
}
</style>
