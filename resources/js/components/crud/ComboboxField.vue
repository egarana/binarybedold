<!--
  ComboboxField - Reusable Combobox Field Component

  Combines combobox with search, clear button, and error handling.

  @example
  ```vue
  <ComboboxField
    label="Vendor"
    placeholder="Select a vendor"
    :items="vendors"
    :searchTerm="searchTerm"
    :modelValue="selectedVendor"
    :error="form.errors.vendor"
    @update:modelValue="v => selectedVendor = v"
    @update:searchTerm="v => searchTerm = v"
  />
  ```
-->

<script setup lang="ts">
import { ref } from 'vue'
import Label from '@/components/ui/label/Label.vue'
import Button from '@/components/ui/button/Button.vue'
import InputError from '@/components/InputError.vue'
import Combobox from '@/components/ui/combobox/Combobox.vue'
import ComboboxAnchor from '@/components/ui/combobox/ComboboxAnchor.vue'
import ComboboxTrigger from '@/components/ui/combobox/ComboboxTrigger.vue'
import ComboboxInput from '@/components/ui/combobox/ComboboxInput.vue'
import ComboboxList from '@/components/ui/combobox/ComboboxList.vue'
import ComboboxGroup from '@/components/ui/combobox/ComboboxGroup.vue'
import ComboboxItem from '@/components/ui/combobox/ComboboxItem.vue'
import ComboboxItemIndicator from '@/components/ui/combobox/ComboboxItemIndicator.vue'
import { Check, ChevronsUpDown, Search, X } from 'lucide-vue-next'
import { cn } from '@/lib/utils'

export interface ComboboxOption {
  value: string
  label: string
  [key: string]: any
}

export interface ComboboxFieldProps {
  /** Field label */
  label: string
  /** Placeholder text */
  placeholder?: string
  /** Search placeholder */
  searchPlaceholder?: string
  /** Available options */
  items: ComboboxOption[]
  /** Search term v-model */
  searchTerm: string
  /** Selected value v-model */
  modelValue?: ComboboxOption
  /** Error message */
  error?: string
  /** Show clear button */
  showClearButton?: boolean
  /** Is field required */
  required?: boolean
  /** Wrapper class */
  wrapperClass?: string
}

const props = withDefaults(defineProps<ComboboxFieldProps>(), {
  placeholder: 'Select an option',
  searchPlaceholder: 'Search...',
  showClearButton: true,
  required: false,
  wrapperClass: 'grid gap-2',
})

const emit = defineEmits<{
  'update:modelValue': [value?: ComboboxOption]
  'update:searchTerm': [value: string]
}>()

const handleClear = () => {
  emit('update:modelValue', undefined)
}

const handleSearchUpdate = (value: string) => {
  emit('update:searchTerm', value)
}
</script>

<template>
  <div :class="wrapperClass">
    <Label>
      {{ label }}
      <span v-if="required" class="text-destructive">*</span>
    </Label>

    <div class="mt-1 flex items-center gap-2">
      <Combobox :model-value="modelValue" @update:model-value="emit('update:modelValue', $event)" class="w-full">
        <ComboboxAnchor as-child>
          <ComboboxTrigger as-child>
            <Button
              type="button"
              variant="outline"
              class="justify-between w-full"
              :class="{ 'font-normal text-muted-foreground': !modelValue?.value }"
            >
              {{ modelValue?.label ?? placeholder }}
              <ChevronsUpDown class="ml-2 h-4 w-4 shrink-0 opacity-50" />
            </Button>
          </ComboboxTrigger>
        </ComboboxAnchor>

        <ComboboxList align="start" class="w-full min-w-[200px]">
          <div class="relative w-full max-w-sm items-center combobox-input-wrapper">
            <ComboboxInput
              :model-value="searchTerm"
              @update:model-value="handleSearchUpdate"
              :placeholder="searchPlaceholder"
            />
            <span class="absolute start-0 inset-y-0 flex items-center justify-center px-3">
              <Search class="size-4 text-muted-foreground" />
            </span>
          </div>

          <ComboboxGroup :class="items.length < 1 ? 'p-0 border-none' : 'border-t'">
            <ComboboxItem
              v-for="item in items"
              :key="item.value"
              :value="item"
            >
              {{ item.label }}
              <ComboboxItemIndicator>
                <Check :class="cn('ml-auto h-4 w-4')" />
              </ComboboxItemIndicator>
            </ComboboxItem>
          </ComboboxGroup>
        </ComboboxList>
      </Combobox>

      <Button
        v-if="showClearButton && modelValue"
        type="button"
        variant="outline"
        @click="handleClear"
      >
        Clear
        <X class="mt-0.5" />
      </Button>
    </div>

    <InputError v-if="error" :message="error" />
  </div>
</template>
