<script setup lang="ts">
/**
 * Users/Edit.vue - REFACTORED VERSION
 *
 * Example of using composables for an Edit page.
 * Notice how similar it is to Create.vue - this consistency makes it easier to maintain.
 */

import { Head, usePage } from '@inertiajs/vue3'
import { ref } from 'vue'
import Input from '@/components/ui/input/Input.vue'
import BaseCrudPage from '@/components/crud/BaseCrudPage.vue'
import FormField from '@/components/crud/FormField.vue'
import CheckboxGrid from '@/components/crud/CheckboxGrid.vue'
import { useFormHandler } from '@/composables/useFormHandler'
import { useBreadcrumbs } from '@/composables/useBreadcrumbs'
import { useCheckboxToggle } from '@/composables/useCheckboxToggle'

// Get data from Inertia props
const page = usePage()
const user = page.props.user as {
  id: number
  name: string
  email: string
  roles: Array<{ id: number; name: string }>
}
const roles = ref(page.props.roles as Array<{ id: number; name: string }>)

// Generate breadcrumbs automatically
const breadcrumbs = useBreadcrumbs({
  resource: 'users',
  resourceLabel: 'Users',
  mode: 'edit',
  resourceId: user.id,
})

// Setup form with automatic submit handling (edit mode)
const { form, submit } = useFormHandler({
  formData: {
    name: user.name,
    email: user.email,
    password: user.password || '',
    roles: user.roles.map((r) => r.id),
  },
  updateRoute: 'users.update',
  resourceId: user.id,
  resourceName: 'User',
  mode: 'edit',
  preserveScroll: true,
})

// Setup checkbox toggle for roles
const { toggle } = useCheckboxToggle(form.roles)
</script>

<template>
  <Head title="Edit User" />

  <BaseCrudPage
    title="Edit user"
    description="Update user information and manage assigned roles"
    :breadcrumbs="breadcrumbs"
    :is-processing="form.processing"
    @submit="submit"
  >
    <template #form-fields>
      <div class="grid gap-x-4 gap-y-6 grid-cols-1 lg:gap-y-4 lg:grid-cols-2">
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
            placeholder="e.g. Sarah Lee"
          />
        </FormField>

        <FormField
          label="Email"
          name="email"
          :required="true"
          :error="form.errors.email"
        >
          <Input
            id="email"
            type="email"
            v-model="form.email"
            autocomplete="email"
            placeholder="e.g. sarahlee@example.com"
          />
        </FormField>

        <FormField
          label="Password"
          name="password"
          :error="form.errors.password"
          wrapper-class="flex flex-col gap-2 lg:col-span-2"
        >
          <Input
            id="password"
            type="password"
            v-model="form.password"
            placeholder="Leave blank to keep current password"
          />
        </FormField>

        <div class="lg:col-span-2">
          <CheckboxGrid
            label="Roles"
            :items="roles"
            :selected-items="form.roles"
            item-key="id"
            item-label="name"
            :error="form.errors.roles"
            @toggle="toggle"
          />
        </div>
      </div>
    </template>
  </BaseCrudPage>
</template>
