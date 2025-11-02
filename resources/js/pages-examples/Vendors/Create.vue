<script setup lang="ts">
/**
 * Vendors/Create.vue - REFACTORED VERSION
 *
 * Example showing Combobox search and TagsInput pattern with composables.
 */

import { Head, usePage } from '@inertiajs/vue3'
import { ref } from 'vue'
import Input from '@/components/ui/input/Input.vue'
import BaseCrudPage from '@/components/crud/BaseCrudPage.vue'
import FormField from '@/components/crud/FormField.vue'
import Label from '@/components/ui/label/Label.vue'
import Button from '@/components/ui/button/Button.vue'
import Combobox from '@/components/ui/combobox/Combobox.vue'
import ComboboxAnchor from '@/components/ui/combobox/ComboboxAnchor.vue'
import ComboboxInput from '@/components/ui/combobox/ComboboxInput.vue'
import ComboboxList from '@/components/ui/combobox/ComboboxList.vue'
import ComboboxGroup from '@/components/ui/combobox/ComboboxGroup.vue'
import ComboboxItem from '@/components/ui/combobox/ComboboxItem.vue'
import { TagsInput, TagsInputItem, TagsInputItemDelete } from '@/components/ui/tags-input'
import Avatar from '@/components/ui/avatar/Avatar.vue'
import AvatarImage from '@/components/ui/avatar/AvatarImage.vue'
import AvatarFallback from '@/components/ui/avatar/AvatarFallback.vue'
import { X } from 'lucide-vue-next'
import { useFormHandler } from '@/composables/useFormHandler'
import { useBreadcrumbs } from '@/composables/useBreadcrumbs'
import { useComboboxSearch } from '@/composables/useComboboxSearch'
import { useInitials } from '@/composables/useInitials'

interface UserOption {
  value: string
  label: {
    name: string
    email: string
    avatar?: string
  }
}

const page = usePage()
const { getInitials } = useInitials()

const breadcrumbs = useBreadcrumbs({
  resource: 'vendors',
  resourceLabel: 'Vendors',
  mode: 'create',
})

const { form, submit } = useFormHandler({
  formData: {
    name: '',
    domain: '',
    slug: '',
    users: [] as UserOption[],
  },
  createRoute: 'vendors.store',
  resourceName: 'Vendor',
  mode: 'create',
})

// Use the combobox search composable
const {
  items: users,
  searchTerm: comboboxSearchTerm,
  isLoading,
} = useComboboxSearch<UserOption>({
  route: 'vendors.create',
  only: ['users'],
  propsKey: 'users',
})

const open = ref(false)

const handleUserSelect = (user: UserOption) => {
  const exists = form.users.some((u) => u.value === user.value)
  if (!exists) {
    form.users.push(user)
  }
  comboboxSearchTerm.value = ''
  open.value = false
}
</script>

<template>
  <Head title="Add Vendor" />

  <BaseCrudPage
    title="Add vendor"
    description="Enter the vendor information and select users to grant access"
    :breadcrumbs="breadcrumbs"
    :is-processing="form.processing"
    @submit="submit"
  >
    <template #form-fields>
      <FormField label="Name" name="name" :required="true" :error="form.errors.name">
        <Input
          id="name"
          v-model="form.name"
          autocomplete="name"
          placeholder="e.g., The Grand Hotel, Lux Villa"
        />
      </FormField>

      <FormField label="Domain" name="domain" :required="true" :error="form.errors.domain">
        <Input
          id="domain"
          v-model="form.domain"
          autocomplete="domain"
          placeholder="e.g., grandhotel.com (no https:// or www)"
        />
      </FormField>

      <FormField label="Slug" name="slug" :required="true" :error="form.errors.slug">
        <Input
          id="slug"
          v-model="form.slug"
          autocomplete="slug"
          placeholder="e.g., grandhotel"
        />
      </FormField>

      <div class="grid">
        <Label>Users</Label>
        <Combobox
          v-model="form.users"
          v-model:open="open"
          class="mt-3 combobox-tags-input-wrapper"
        >
          <ComboboxAnchor as-child class="rounded-none h-auto !p-0 !block !w-full">
            <ComboboxInput
              v-model="comboboxSearchTerm"
              placeholder="Type to search and add users"
            />
          </ComboboxAnchor>

          <ComboboxList
            align="start"
            :class="users.length < 1 ? 'border-none' : ''"
            class="w-full min-w-[200px]"
          >
            <ComboboxGroup :class="users.length < 1 ? 'p-0' : ''">
              <ComboboxItem
                v-for="user in users"
                :key="user.value"
                :value="user"
                @select.prevent="() => handleUserSelect(user)"
              >
                {{ user.label.name }}
              </ComboboxItem>
            </ComboboxGroup>
          </ComboboxList>
        </Combobox>

        <div v-if="form.users.length > 0" class="mt-4 pt-4 border-t text-sm">
          <h4 class="font-medium">People with access</h4>
          <div class="mt-4 grid gap-6">
            <TagsInput v-model="form.users" class="grid border-none p-0 gap-6">
              <TagsInputItem
                v-for="item in form.users"
                :key="item.value"
                :value="item"
                class="bg-transparent h-auto"
              >
                <div class="flex items-center justify-start gap-4 w-full">
                  <Avatar class="overflow-hidden rounded-lg h-10 w-10 text-sm">
                    <AvatarImage
                      v-if="item.label?.avatar"
                      :src="item.label.avatar"
                      :alt="item.label.name"
                    />
                    <AvatarFallback class="rounded-lg text-black dark:text-white">
                      {{ getInitials(item.label?.name ?? 'System') }}
                    </AvatarFallback>
                  </Avatar>
                  <div class="max-w-[120px] md:max-w-none">
                    <p class="font-medium leading-none line-clamp-1">
                      {{ item.label.name }}
                    </p>
                    <p class="text-muted-foreground line-clamp-1 truncate">
                      {{ item.label.email }}
                    </p>
                  </div>
                  <TagsInputItemDelete class="ms-auto">
                    <Button variant="outline">
                      Remove
                      <X />
                    </Button>
                  </TagsInputItemDelete>
                </div>
              </TagsInputItem>
            </TagsInput>
          </div>
        </div>
      </div>
    </template>
  </BaseCrudPage>
</template>

<!--
  Original: ~240 lines
  Refactored: ~189 lines
  Reduction: ~21% fewer lines

  Main benefits:
  - useComboboxSearch handles all the debouncing and state management
  - useFormHandler handles submit, keyboard shortcuts, toasts
  - No lifecycle hooks needed
  - Cleaner and more maintainable
-->
