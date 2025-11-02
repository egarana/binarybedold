<!--
  CheckboxGrid - Reusable Checkbox Grid Component

  Provides a grid of checkboxes with toggle functionality.

  @example
  ```vue
  <CheckboxGrid
    label="Roles"
    :items="roles"
    :selectedItems="form.roles"
    itemKey="id"
    itemLabel="name"
    @toggle="toggle"
  />
  ```
-->

<script setup lang="ts">
import Label from '@/components/ui/label/Label.vue'
import Checkbox from '@/components/ui/checkbox/Checkbox.vue'
import InputError from '@/components/InputError.vue'

export interface CheckboxGridProps {
  /** Field label */
  label: string
  /** Available items */
  items: any[]
  /** Selected item values */
  selectedItems: any[]
  /** Key to use as value (e.g., 'id') */
  itemKey: string
  /** Key to use as label (e.g., 'name') */
  itemLabel: string
  /** Error message */
  error?: string
  /** Grid columns (responsive) */
  gridCols?: string
  /** Empty state message */
  emptyMessage?: string
  /** Is field required */
  required?: boolean
}

const props = withDefaults(defineProps<CheckboxGridProps>(), {
  gridCols: 'grid-cols-1 gap-2.5 md:grid-cols-2 md:gap-3 lg:grid-cols-4',
  emptyMessage: 'No items available.',
  required: false,
})

const emit = defineEmits<{
  toggle: [value: any]
}>()

const isSelected = (item: any) => {
  const value = item[props.itemKey]
  return props.selectedItems.includes(value)
}

const handleToggle = (item: any) => {
  const value = item[props.itemKey]
  emit('toggle', value)
}
</script>

<template>
  <div class="grid gap-2">
    <Label>
      {{ label }}
      <span v-if="required" class="text-destructive">*</span>
    </Label>

    <div v-if="items.length" :class="`mt-1 grid ${gridCols}`">
      <Label
        v-for="(item, index) in items"
        :key="index"
        :for="String(item[itemKey])"
        class="flex flex-row items-start gap-x-3 space-y-0 rounded-md border p-4 hover:cursor-pointer hover:bg-muted/50 shadow-xs"
      >
        <Checkbox
          :id="String(item[itemLabel])"
          :value="item[itemKey]"
          :model-value="isSelected(item)"
          @update:model-value="handleToggle(item)"
          class="border-foreground"
        />
        <div class="leading-none">
          <p class="text-sm font-normal leading-none block peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
            {{ item[itemLabel] }}
          </p>
        </div>
      </Label>
    </div>

    <p v-else class="text-muted-foreground text-sm mt-1">
      {{ emptyMessage }}
    </p>

    <InputError v-if="error" :message="error" />
  </div>
</template>
