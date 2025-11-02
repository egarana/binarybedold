# 📋 Quick Reference - CRUD Composables & Components

> **Untuk yang pelupa**: Simpan halaman ini sebagai bookmark! 🔖

---

## 🚀 Quick Start Template

### Create Page Template

```vue
<script setup lang="ts">
import { Head, usePage } from '@inertiajs/vue3'
import Input from '@/components/ui/input/Input.vue'
import BaseCrudPage from '@/components/crud/BaseCrudPage.vue'
import FormField from '@/components/crud/FormField.vue'
import { useFormHandler } from '@/composables/useFormHandler'
import { useBreadcrumbs } from '@/composables/useBreadcrumbs'

const breadcrumbs = useBreadcrumbs({
  resource: 'RESOURCE_NAME',      // e.g., 'users'
  resourceLabel: 'RESOURCE_LABEL', // e.g., 'Users'
  mode: 'create',
})

const { form, submit } = useFormHandler({
  formData: {
    // Your form fields here
    name: '',
    email: '',
  },
  createRoute: 'ROUTE.store',      // e.g., 'users.store'
  resourceName: 'RESOURCE',        // e.g., 'User'
  mode: 'create',
})
</script>

<template>
  <Head title="Add RESOURCE" />

  <BaseCrudPage
    title="Add RESOURCE_LABEL"
    description="DESCRIPTION"
    :breadcrumbs="breadcrumbs"
    :is-processing="form.processing"
    @submit="submit"
  >
    <template #form-fields>
      <FormField label="Name" name="name" :error="form.errors.name">
        <Input v-model="form.name" placeholder="Enter name" />
      </FormField>
      <!-- Add more fields here -->
    </template>
  </BaseCrudPage>
</template>
```

### Edit Page Template

```vue
<script setup lang="ts">
import { Head, usePage } from '@inertiajs/vue3'
import Input from '@/components/ui/input/Input.vue'
import BaseCrudPage from '@/components/crud/BaseCrudPage.vue'
import FormField from '@/components/crud/FormField.vue'
import { useFormHandler } from '@/composables/useFormHandler'
import { useBreadcrumbs } from '@/composables/useBreadcrumbs'

const page = usePage()
const resource = page.props.RESOURCE_NAME as { id: number; name: string }

const breadcrumbs = useBreadcrumbs({
  resource: 'RESOURCE_NAME',
  resourceLabel: 'RESOURCE_LABEL',
  mode: 'edit',
  resourceId: resource.id,
})

const { form, submit } = useFormHandler({
  formData: {
    name: resource.name,
    email: resource.email,
    // ... other fields
  },
  updateRoute: 'ROUTE.update',
  resourceId: resource.id,
  resourceName: 'RESOURCE',
  mode: 'edit',
})
</script>

<template>
  <Head title="Edit RESOURCE" />

  <BaseCrudPage
    title="Edit RESOURCE_LABEL"
    description="DESCRIPTION"
    :breadcrumbs="breadcrumbs"
    :is-processing="form.processing"
    @submit="submit"
  >
    <template #form-fields>
      <FormField label="Name" name="name" :error="form.errors.name">
        <Input v-model="form.name" />
      </FormField>
    </template>
  </BaseCrudPage>
</template>
```

---

## 🔧 Common Patterns

### 1. Simple Form Field

```vue
<FormField label="Email" name="email" :required="true" :error="form.errors.email">
  <Input v-model="form.email" type="email" placeholder="user@example.com" />
</FormField>
```

### 2. Combobox with Search

```vue
<script setup>
const { items: vendors, searchTerm } = useComboboxSearch({
  route: 'units.create',
  only: ['vendors'],
  propsKey: 'vendors',
})
</script>

<template>
  <ComboboxField
    label="Vendor"
    :items="vendors"
    :searchTerm="searchTerm"
    :modelValue="selectedVendor"
    @update:modelValue="v => selectedVendor = v"
    @update:searchTerm="v => searchTerm = v"
  />
</template>
```

### 3. Checkbox Grid (Roles/Permissions)

```vue
<script setup>
const { toggle } = useCheckboxToggle(form.permissions)
</script>

<template>
  <CheckboxGrid
    label="Permissions"
    :items="permissions"
    :selected-items="form.permissions"
    item-key="id"
    item-label="name"
    @toggle="toggle"
  />
</template>
```

### 4. Textarea

```vue
<FormField label="Description" name="description" :error="form.errors.description">
  <Textarea v-model="form.description" rows="5" />
</FormField>
```

### 5. Number Field

```vue
<FormField label="Quantity" name="qty" :error="form.errors.qty">
  <NumberField v-model="form.qty" :min="0" />
</FormField>
```

---

## 📝 Cheat Sheet

### useFormHandler

```typescript
const { form, submit } = useFormHandler({
  formData: { /* your fields */ },
  createRoute: 'resource.store',      // for create
  updateRoute: 'resource.update',     // for edit
  resourceId: id,                     // for edit
  resourceName: 'Resource',           // for toast
  mode: 'create' | 'edit',
  preserveScroll: true | false,       // optional
  onSuccessCallback: () => {},        // optional
  onErrorCallback: (errors) => {},    // optional
})
```

### useComboboxSearch

```typescript
const { items, searchTerm, isLoading } = useComboboxSearch({
  route: 'route.name',
  routeParams: { id: 1 },            // optional, for edit routes
  only: ['propKey'],
  propsKey: 'propKey',
  debounceMs: 300,                   // optional
})
```

### useCheckboxToggle

```typescript
const { toggle, isSelected, selectAll, deselectAll } = useCheckboxToggle(
  form.arrayField  // e.g., form.permissions
)
```

### useBreadcrumbs

```typescript
const breadcrumbs = useBreadcrumbs({
  resource: 'users',
  resourceLabel: 'Users',
  mode: 'create' | 'edit' | 'show',
  resourceId: 123,                   // required for edit/show
})
```

---

## 🎨 Component Props Quick Reference

### BaseCrudPage

```vue
<BaseCrudPage
  title="string"
  description="string"
  :breadcrumbs="BreadcrumbItem[]"
  :is-processing="boolean"
  submit-button-text="string"        <!-- optional, default: 'Save' -->
  :show-submit-button="boolean"      <!-- optional, default: true -->
  @submit="handler"
>
  <template #form-fields>...</template>
  <template #content>...</template>
  <template #submit-button>...</template>
</BaseCrudPage>
```

### FormField

```vue
<FormField
  label="string"
  name="string"
  :required="boolean"                <!-- optional -->
  :error="string"                    <!-- optional -->
  wrapper-class="string"             <!-- optional -->
>
  <Input ... />
</FormField>
```

### ComboboxField

```vue
<ComboboxField
  label="string"
  :items="ComboboxOption[]"
  :searchTerm="string"
  :modelValue="ComboboxOption"
  :error="string"                    <!-- optional -->
  placeholder="string"               <!-- optional -->
  :show-clear-button="boolean"       <!-- optional -->
  @update:modelValue="handler"
  @update:searchTerm="handler"
/>
```

### CheckboxGrid

```vue
<CheckboxGrid
  label="string"
  :items="any[]"
  :selected-items="any[]"
  item-key="string"                  <!-- e.g., 'id' -->
  item-label="string"                <!-- e.g., 'name' -->
  :error="string"                    <!-- optional -->
  grid-cols="string"                 <!-- optional -->
  @toggle="handler"
/>
```

---

## 🔥 Hot Tips

### 1. Auto-Import Setup (Optional)

Tambahkan ke `vite.config.ts` untuk auto-import:

```typescript
import Components from 'unplugin-vue-components/vite'

export default {
  plugins: [
    Components({
      dirs: ['resources/js/components/crud'],
      dts: 'resources/js/components.d.ts',
    }),
  ],
}
```

### 2. TypeScript Tips

Semua composables sudah fully typed! Manfaatkan auto-completion:

```typescript
// Ctrl+Space untuk lihat options
const { form, submit } = useFormHandler({
  // Type hints akan muncul
})
```

### 3. Custom Validation Messages

Jika perlu custom validation message dari Laravel:

```php
// In your controller
$request->validate([
    'email' => 'required|email',
], [
    'email.required' => 'Email wajib diisi!',
    'email.email' => 'Format email tidak valid!',
]);
```

FormField akan otomatis display error dari Laravel.

### 4. Debugging

```vue
<script setup>
const { form, submit } = useFormHandler({ ... })

// Debug form state
console.log('Form data:', form.data())
console.log('Form errors:', form.errors)
console.log('Is processing:', form.processing)
</script>
```

---

## 📦 File Locations

```
resources/js/
├── composables/
│   ├── useFormHandler.ts        ← Form handling
│   ├── useComboboxSearch.ts     ← Search dengan debounce
│   ├── useCheckboxToggle.ts     ← Toggle checkboxes
│   └── useBreadcrumbs.ts        ← Generate breadcrumbs
│
├── components/crud/
│   ├── BaseCrudPage.vue         ← Layout wrapper
│   ├── FormField.vue            ← Field dengan label & error
│   ├── ComboboxField.vue        ← Combobox dengan search
│   └── CheckboxGrid.vue         ← Grid checkboxes
│
└── pages-examples/              ← LIHAT INI untuk contoh!
    ├── Users/
    │   ├── Create.vue
    │   └── Edit.vue
    ├── Roles/Create.vue
    └── Vendors/Create.vue
```

---

## ⚡ Performance Tips

1. **Lazy Load Components** (jika diperlukan):
```vue
<script setup>
const CheckboxGrid = defineAsyncComponent(
  () => import('@/components/crud/CheckboxGrid.vue')
)
</script>
```

2. **Debounce Settings**:
```typescript
// Untuk fast typing users
useComboboxSearch({ ..., debounceMs: 500 })

// Untuk slow connection
useComboboxSearch({ ..., debounceMs: 1000 })
```

---

## 🐛 Troubleshooting

### Issue: Keyboard shortcut tidak bekerja

**Solusi**: Pastikan menggunakan `useFormHandler`, bukan manual `useForm()`:

```typescript
// ❌ Wrong
const form = useForm({ ... })

// ✅ Correct
const { form, submit } = useFormHandler({ ... })
```

### Issue: Toast tidak muncul

**Solusi**: Import `toast` dari `vue-sonner` sudah ada di `useFormHandler`. Jangan import manual.

### Issue: Breadcrumbs salah

**Solusi**: Check `resource` dan `resourceId`:

```typescript
// ❌ Wrong
useBreadcrumbs({ resource: 'user', ... })  // singular

// ✅ Correct
useBreadcrumbs({ resource: 'users', ... }) // plural
```

---

## 🎯 Next Steps

1. ✅ Baca dokumentasi lengkap: `docs/CRUD_COMPOSABLES_GUIDE.md`
2. ✅ Lihat examples di `resources/js/pages-examples/`
3. ✅ Copy-paste template di atas
4. ✅ Customize sesuai kebutuhan
5. ✅ Enjoy coding! 🎉

---

**Happy Coding! 🚀**

> Jangan lupa bookmark halaman ini! Karena kamu pelupa ingat? 😉
