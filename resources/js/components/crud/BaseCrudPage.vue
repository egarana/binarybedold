<!--
  BaseCrudPage - Reusable CRUD Page Layout Component

  Provides consistent layout structure for Create and Edit pages.

  @example
  ```vue
  <BaseCrudPage
    :title="'Add user'"
    :description="'Create a new user'"
    :breadcrumbs="breadcrumbs"
    @submit="submit"
    :is-processing="form.processing"
  >
    <template #form-fields>
      <FormField label="Name" name="name" required>
        <Input v-model="form.name" />
      </FormField>
    </template>
  </BaseCrudPage>
  ```
-->

<script setup lang="ts">
import AppLayout from '@/layouts/AppLayout.vue'
import HeadingSmall from '@/components/HeadingSmall.vue'
import Button from '@/components/ui/button/Button.vue'
import { Separator } from '@/components/ui/separator'
import type { BreadcrumbItem } from '@/types'

export interface BaseCrudPageProps {
  /** Page title */
  title: string
  /** Page description */
  description: string
  /** Breadcrumbs array */
  breadcrumbs: BreadcrumbItem[]
  /** Whether form is processing */
  isProcessing?: boolean
  /** Submit button text */
  submitButtonText?: string
  /** Show submit button */
  showSubmitButton?: boolean
  /** Custom form classes */
  formClass?: string
}

const props = withDefaults(defineProps<BaseCrudPageProps>(), {
  isProcessing: false,
  submitButtonText: 'Save',
  showSubmitButton: true,
  formClass: 'space-y-6 h-full flex flex-col',
})

const emit = defineEmits<{
  submit: []
}>()

const handleSubmit = (e: Event) => {
  e.preventDefault()
  emit('submit')
}
</script>

<template>
  <AppLayout :breadcrumbs="breadcrumbs">
    <div class="flex h-full flex-1 flex-col gap-4 rounded-xl p-4 overflow-x-auto">
      <div class="flex flex-col space-y-6 min-h-full">
        <!-- Header Section -->
        <slot name="header">
          <HeadingSmall :title="title" :description="description" />
        </slot>

        <Separator />

        <!-- Form Section -->
        <form @submit="handleSubmit" :class="formClass">
          <!-- Form Fields Slot -->
          <slot name="form-fields" />

          <!-- Custom Content Slot (for tabs, additional sections, etc.) -->
          <slot name="content" />

          <!-- Submit Button -->
          <div v-if="showSubmitButton" class="mt-auto text-right">
            <slot name="submit-button">
              <Button :disabled="isProcessing">
                {{ submitButtonText }}
              </Button>
            </slot>
          </div>
        </form>
      </div>
    </div>
  </AppLayout>
</template>
