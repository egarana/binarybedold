<!--
  FormField - Reusable Form Field Wrapper Component

  Provides consistent structure for form fields with label, input, and error message.

  @example
  ```vue
  <FormField
    label="Email"
    name="email"
    :required="true"
    :error="form.errors.email"
  >
    <Input v-model="form.email" type="email" />
  </FormField>
  ```
-->

<script setup lang="ts">
import Label from '@/components/ui/label/Label.vue'
import InputError from '@/components/InputError.vue'

export interface FormFieldProps {
  /** Field label */
  label: string
  /** Field name (for HTML attributes) */
  name: string
  /** Is field required */
  required?: boolean
  /** Error message */
  error?: string
  /** Custom wrapper class */
  wrapperClass?: string
  /** Label class */
  labelClass?: string
  /** Show label */
  showLabel?: boolean
}

const props = withDefaults(defineProps<FormFieldProps>(), {
  required: false,
  wrapperClass: 'grid gap-2',
  labelClass: '',
  showLabel: true,
})
</script>

<template>
  <div :class="wrapperClass">
    <Label v-if="showLabel" :for="name" :class="labelClass">
      {{ label }}
      <span v-if="required" class="text-destructive">*</span>
    </Label>

    <div class="mt-1">
      <slot />
    </div>

    <InputError v-if="error" :message="error" />
  </div>
</template>
