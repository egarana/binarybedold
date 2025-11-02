<script setup lang="ts">
/**
 * Roles/Create.vue - REFACTORED VERSION
 *
 * Example showing how roles/permissions create page can be simplified.
 */

import { Head, usePage } from '@inertiajs/vue3'
import Input from '@/components/ui/input/Input.vue'
import BaseCrudPage from '@/components/crud/BaseCrudPage.vue'
import FormField from '@/components/crud/FormField.vue'
import CheckboxGrid from '@/components/crud/CheckboxGrid.vue'
import { useFormHandler } from '@/composables/useFormHandler'
import { useBreadcrumbs } from '@/composables/useBreadcrumbs'
import { useCheckboxToggle } from '@/composables/useCheckboxToggle'

const page = usePage()
const permissions = page.props.permissions as Array<{ id: number; name: string }>

const breadcrumbs = useBreadcrumbs({
  resource: 'roles',
  resourceLabel: 'Roles & Permissions',
  mode: 'create',
})

const { form, submit } = useFormHandler({
  formData: {
    name: '',
    permissions: [],
  },
  createRoute: 'roles.store',
  resourceName: 'Role',
  mode: 'create',
})

const { toggle } = useCheckboxToggle(form.permissions)
</script>

<template>
  <Head title="Add Role" />

  <BaseCrudPage
    title="Add role"
    description="Define a role name and assign permissions to control access"
    :breadcrumbs="breadcrumbs"
    :is-processing="form.processing"
    @submit="submit"
  >
    <template #form-fields>
      <FormField
        label="Name"
        name="name"
        :required="true"
        :error="form.errors.name"
      >
        <Input
          id="name"
          v-model="form.name"
          autocomplete="name"
          placeholder="Role name (e.g. super-admin, editor)"
        />
      </FormField>

      <CheckboxGrid
        label="Permissions"
        :items="permissions"
        :selected-items="form.permissions"
        item-key="id"
        item-label="name"
        :error="form.errors.permissions"
        empty-message="No permissions available."
        @toggle="toggle"
      />
    </template>
  </BaseCrudPage>
</template>

<!--
  Original: ~133 lines
  Refactored: ~76 lines
  Reduction: ~43% fewer lines!

  The pattern is EXACTLY the same as Users - this consistency
  makes it incredibly easy to maintain and understand.
-->
