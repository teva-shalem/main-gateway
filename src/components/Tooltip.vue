<template>
<span class="tooltip-container">
  <b-link :id="identifier" class="tooltip-trigger"><slot></slot></b-link>

  <b-popover 
    triggers="hover focus"
    :target="identifier" 
    :placement="position || 'top'"
    :show="show"
    @show="$emit('show')">
    <template #default><slot name="content"></slot></template>
  </b-popover>
</span>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name    : 'Tooltip',
  props   : {
    position: {
      type   : String,
      default: 'top',
    },
    show: {
      type   : Boolean,
      default: false,
    },
  },
  emits: ['show'],
  computed: {
    identifier: function(): string {
      return Math.random().toString()
    },
  },
})
</script>

<style scoped lang="scss">
@import "./src/styles/variables";

.tooltip-trigger {
  border-bottom: 3px solid $info;
  cursor: pointer;
  text-decoration: none;
  color: inherit;
  white-space: nowrap;

  &:focus {
    outline: 0;
    background: rgba($info, 0.3);
  }
}
</style>
