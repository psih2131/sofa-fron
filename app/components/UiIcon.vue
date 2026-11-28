<template>
  <svg
    class="ui-icon"
    :width="size"
    :height="size"
    :viewBox="name === 'check' ? '0 0 30 30' : '0 0 24 24'"
    fill="none"
    aria-hidden="true"
  >
    <template v-if="name === 'arrow'">
      <path d="M4 12h15" stroke="currentColor" stroke-width="1.2" />
      <path d="M14 7l5 5-5 5" stroke="currentColor" stroke-width="1.2" />
    </template>
    <template v-else-if="name === 'burger'">
      <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" />
    </template>
    <template v-else-if="name === 'search'">
      <circle cx="11" cy="11" r="6" stroke="currentColor" stroke-width="1.2" />
      <path d="M16 16l4 4" stroke="currentColor" stroke-width="1.2" />
    </template>
    <template v-else-if="name === 'close'">
      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" />
    </template>
    <template v-else-if="name === 'cart'">
      <path d="M5 7h15l-1.4 8.2a1 1 0 0 1-1 .8H8.2a1 1 0 0 1-1-.8L5 7Z" stroke="currentColor" stroke-width="1.2" />
      <path d="M8 7l1.2-2.5h6.2L16.5 7" stroke="currentColor" stroke-width="1.2" />
      <circle cx="9" cy="19" r="1" fill="currentColor" />
      <circle cx="16" cy="19" r="1" fill="currentColor" />
    </template>
    <template v-else-if="name === 'check'">
      <rect
        :x="checkInset"
        :y="checkInset"
        :width="30 - checkInset * 2"
        :height="30 - checkInset * 2"
        fill="none"
        stroke="#000"
        stroke-width="1"
        vector-effect="non-scaling-stroke"
      />
      <path
        v-if="checked"
        d="M23 9 12 20 7 15"
        fill="none"
        stroke="#000"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </template>
    <template v-else-if="name === 'hand'">
      <path d="M8 11V6.5a1.2 1.2 0 0 1 2.4 0V11" stroke="currentColor" stroke-width="1.2" />
      <path d="M10.4 10.2V5.2a1.2 1.2 0 0 1 2.4 0v5" stroke="currentColor" stroke-width="1.2" />
      <path d="M12.8 10.5V6.8a1.2 1.2 0 0 1 2.4 0V13" stroke="currentColor" stroke-width="1.2" />
      <path d="M8 11.2c0 4 1.6 7.3 5.2 7.3 3.2 0 5.3-2.2 5.3-5.2v-2.2" stroke="currentColor" stroke-width="1.2" />
    </template>
    <template v-else-if="name === 'weave'">
      <path d="M5 7c3 0 3 3 6 3s3-3 6-3 3 3 2 3" stroke="currentColor" stroke-width="1.2" />
      <path d="M5 12c3 0 3 3 6 3s3-3 6-3 3 3 2 3" stroke="currentColor" stroke-width="1.2" />
      <path d="M7 5v14M12 5v14M17 5v14" stroke="currentColor" stroke-width="1.2" />
    </template>
    <template v-else-if="name === 'like'">
      <path d="M12 19s-6.2-3.8-6.2-8A3.4 3.4 0 0 1 12 8.6 3.4 3.4 0 0 1 18.2 11c0 4.2-6.2 8-6.2 8Z" stroke="currentColor" stroke-width="1.2" />
    </template>
    <template v-else-if="name === 'pointer'">
      <path d="M4 18C8 16 12 10 18 6" stroke="currentColor" stroke-width="1.2" />
      <path d="M12 5h7v7" stroke="currentColor" stroke-width="1.2" />
    </template>
  </svg>
</template>

<script setup>
const props = defineProps({
  name: { type: String, required: true },
  size: { type: [Number, String], default: 24 },
  checked: { type: Boolean, default: false },
})

const checkInset = computed(() => 15 / Number(props.size || 30))
</script>
