# 📚 Panduan Lengkap CRUD Composables & Components

## 🎯 Tujuan

Dokumentasi ini dibuat untuk membantu developer (terutama yang pelupa seperti kamu 😄) dalam menggunakan composables dan components yang sudah dibuat untuk mempercepat development dan mengurangi duplikasi code.

## 🏗️ Arsitektur

Arsitektur ini menggunakan **monolith berbasis service dan composable** yang mengikuti industry-standard dan open-source best practices.

```
resources/js/
├── composables/           # Reusable logic (composition functions)
│   ├── useFormHandler.ts
│   ├── useComboboxSearch.ts
│   ├── useCheckboxToggle.ts
│   ├── useBreadcrumbs.ts
│   └── useInitials.ts (existing)
├── components/
│   └── crud/              # Reusable CRUD components
│       ├── BaseCrudPage.vue
│       ├── FormField.vue
│       ├── ComboboxField.vue
│       └── CheckboxGrid.vue
└── pages/                 # Your actual pages
    ├── Users/
    ├── Roles/
    ├── Vendors/
    └── ...
```

---

## 🧩 Composables

### 1. `useFormHandler`

**Tujuan**: Mengelola form submission, keyboard shortcuts (Cmd/Ctrl+S), dan toast notifications.

#### Fitur:
- ✅ Automatic form submission (POST untuk create, PUT untuk update)
- ✅ Keyboard shortcut (Cmd/Ctrl+S)
- ✅ Toast notifications untuk success/error
- ✅ Lifecycle management (onMounted/onUnmounted)
- ✅ Custom callbacks untuk success/error

#### Cara Pakai:

```typescript
import { useFormHandler } from '@/composables/useFormHandler'

// CREATE MODE
const { form, submit } = useFormHandler({
  formData: {
    name: '',
    email: '',
  },
  createRoute: 'users.store',
  resourceName: 'User',
  mode: 'create',
})

// EDIT MODE
const { form, submit } = useFormHandler({
  formData: {
    name: user.name,
    email: user.email,
  },
  updateRoute: 'users.update',
  resourceId: user.id,
  resourceName: 'User',
  mode: 'edit',
})
```

#### Options:

| Option | Type | Required | Description |
|--------|------|----------|-------------|
| `formData` | `Object` | ✅ | Initial form data |
| `createRoute` | `string` | For create | Laravel route name untuk create |
| `updateRoute` | `string` | For edit | Laravel route name untuk update |
| `resourceId` | `number\|string` | For edit | ID resource untuk update |
| `resourceName` | `string` | ✅ | Nama resource untuk toast message |
| `mode` | `'create'\|'edit'` | ✅ | Mode form |
| `preserveScroll` | `boolean` | ❌ | Preserve scroll on success (default: false) |
| `onSuccessCallback` | `Function` | ❌ | Custom success callback |
| `onErrorCallback` | `Function` | ❌ | Custom error callback |

---

### 2. `useComboboxSearch`

**Tujuan**: Mengelola debounced search untuk combobox dengan Inertia partial reload.

#### Fitur:
- ✅ Debounced search (default 300ms)
- ✅ Automatic state management
- ✅ Inertia partial reload (hanya reload data yang diperlukan)
- ✅ Loading state
- ✅ Auto-clear saat search kosong

#### Cara Pakai:

```typescript
import { useComboboxSearch } from '@/composables/useComboboxSearch'

const {
  items: vendors,           // Array hasil search
  searchTerm,               // v-model untuk search input
  isLoading,                // Loading state
} = useComboboxSearch({
  route: 'units.create',    // Route untuk fetch data
  only: ['vendors'],        // Hanya reload props 'vendors'
  propsKey: 'vendors',      // Key di usePage().props
  debounceMs: 300,          // Debounce delay (optional)
})
```

#### Options:

| Option | Type | Required | Default | Description |
|--------|------|----------|---------|-------------|
| `route` | `string` | ✅ | - | Route name untuk fetch data |
| `routeParams` | `Object` | ❌ | `{}` | Parameter untuk route (e.g., `{ id: 1 }` untuk edit) |
| `only` | `string[]` | ✅ | - | Props yang akan di-reload |
| `propsKey` | `string` | ✅ | - | Key di `usePage().props` |
| `debounceMs` | `number` | ❌ | 300 | Debounce delay dalam ms |

---

### 3. `useCheckboxToggle`

**Tujuan**: Mengelola toggle logic untuk checkbox arrays (permissions, roles, dll).

#### Fitur:
- ✅ Toggle (add/remove) item dari array
- ✅ Check if item selected
- ✅ Select/deselect all
- ✅ Custom comparison function

#### Cara Pakai:

```typescript
import { useCheckboxToggle } from '@/composables/useCheckboxToggle'

const form = useForm({
  permissions: [1, 2, 3],
})

const { toggle, isSelected, selectAll, deselectAll } = useCheckboxToggle(form.permissions)

// Di template:
// <Checkbox @update:model-value="toggle(permission.id)" />
```

#### Methods:

| Method | Parameters | Description |
|--------|------------|-------------|
| `toggle(value)` | `value: any` | Toggle item di array |
| `isSelected(value)` | `value: any` | Check apakah item selected |
| `selectAll(items)` | `items: any[]` | Select semua items |
| `deselectAll()` | - | Deselect semua items |

---

### 4. `useBreadcrumbs`

**Tujuan**: Generate breadcrumbs otomatis untuk CRUD pages.

#### Fitur:
- ✅ Auto-generate breadcrumbs berdasarkan mode
- ✅ Support create, edit, show modes
- ✅ Custom breadcrumb support
- ✅ Prepend additional breadcrumbs

#### Cara Pakai:

```typescript
import { useBreadcrumbs } from '@/composables/useBreadcrumbs'

// CREATE MODE
const breadcrumbs = useBreadcrumbs({
  resource: 'users',
  resourceLabel: 'Users',
  mode: 'create',
})
// Result: [{ title: 'Users', href: '/users' }, { title: 'Add User', href: '/users/create' }]

// EDIT MODE
const breadcrumbs = useBreadcrumbs({
  resource: 'users',
  resourceLabel: 'Users',
  mode: 'edit',
  resourceId: 123,
})
// Result: [{ title: 'Users', href: '/users' }, { title: 'Edit User', href: '/users/123/edit' }]
```

---

## 🎨 Components

### 1. `BaseCrudPage`

**Tujuan**: Layout konsisten untuk semua CRUD pages.

#### Fitur:
- ✅ AppLayout wrapper
- ✅ Heading & description
- ✅ Breadcrumbs
- ✅ Form with submit handling
- ✅ Separator
- ✅ Submit button with loading state
- ✅ Customizable slots

#### Cara Pakai:

```vue
<BaseCrudPage
  title="Add user"
  description="Create a new user"
  :breadcrumbs="breadcrumbs"
  :is-processing="form.processing"
  @submit="submit"
>
  <template #form-fields>
    <!-- Your form fields here -->
  </template>
</BaseCrudPage>
```

#### Props:

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `title` | `string` | ✅ | - | Page title |
| `description` | `string` | ✅ | - | Page description |
| `breadcrumbs` | `BreadcrumbItem[]` | ✅ | - | Breadcrumbs array |
| `isProcessing` | `boolean` | ❌ | `false` | Form processing state |
| `submitButtonText` | `string` | ❌ | `'Save'` | Submit button text |
| `showSubmitButton` | `boolean` | ❌ | `true` | Show submit button |

#### Slots:

| Slot | Description |
|------|-------------|
| `#header` | Custom header (replaces HeadingSmall) |
| `#form-fields` | Form fields content |
| `#content` | Additional content (tabs, sections, etc.) |
| `#submit-button` | Custom submit button |

---

### 2. `FormField`

**Tujuan**: Wrapper konsisten untuk form fields dengan label, input, dan error.

#### Cara Pakai:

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

#### Props:

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `label` | `string` | ✅ | - | Field label |
| `name` | `string` | ✅ | - | Field name (for HTML attributes) |
| `required` | `boolean` | ❌ | `false` | Show required indicator (*) |
| `error` | `string` | ❌ | - | Error message |
| `wrapperClass` | `string` | ❌ | `'grid gap-2'` | Wrapper CSS class |

---

### 3. `ComboboxField`

**Tujuan**: Combobox dengan search, clear button, dan error handling.

#### Cara Pakai:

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

#### Props:

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `label` | `string` | ✅ | - | Field label |
| `placeholder` | `string` | ❌ | `'Select an option'` | Placeholder text |
| `searchPlaceholder` | `string` | ❌ | `'Search...'` | Search placeholder |
| `items` | `ComboboxOption[]` | ✅ | - | Available options |
| `searchTerm` | `string` | ✅ | - | Search term v-model |
| `modelValue` | `ComboboxOption` | ❌ | - | Selected value |
| `error` | `string` | ❌ | - | Error message |
| `showClearButton` | `boolean` | ❌ | `true` | Show clear button |

---

### 4. `CheckboxGrid`

**Tujuan**: Grid checkboxes untuk permissions, roles, dll.

#### Cara Pakai:

```vue
<CheckboxGrid
  label="Roles"
  :items="roles"
  :selected-items="form.roles"
  item-key="id"
  item-label="name"
  :error="form.errors.roles"
  @toggle="toggle"
/>
```

#### Props:

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `label` | `string` | ✅ | - | Field label |
| `items` | `any[]` | ✅ | - | Available items |
| `selectedItems` | `any[]` | ✅ | - | Selected item values |
| `itemKey` | `string` | ✅ | - | Key untuk value (e.g., 'id') |
| `itemLabel` | `string` | ✅ | - | Key untuk label (e.g., 'name') |
| `error` | `string` | ❌ | - | Error message |
| `gridCols` | `string` | ❌ | `'grid-cols-1 ...'` | Grid columns class |
| `emptyMessage` | `string` | ❌ | `'No items available.'` | Empty state message |

---

## 📖 Migration Guide

### Before (Old Pattern)

```vue
<script setup>
import { useForm, usePage, onMounted, onUnmounted } from '@inertiajs/vue3'
import { toast } from 'vue-sonner'

const page = usePage()
const roles = page.props.roles

const form = useForm({
  name: '',
  email: '',
  roles: [],
})

const submit = () => {
  form.post(route('users.store'), {
    onSuccess: () => {
      toast('User created', {
        description: 'The user has been created successfully',
        action: { label: 'Close' }
      })
    },
    onError: () => {
      toast('Error creating user', {
        description: 'Something went wrong',
        action: { label: 'Close' }
      })
    }
  })
}

const toggleRole = (value) => {
  if (form.roles.includes(value)) {
    form.roles = form.roles.filter(r => r !== value)
  } else {
    form.roles.push(value)
  }
}

const handleKeydown = (e) => {
  const isMac = navigator.platform.toUpperCase().includes('MAC')
  if ((isMac && e.metaKey && e.key === 's') || (!isMac && e.ctrlKey && e.key === 's')) {
    e.preventDefault()
    submit()
  }
}

onMounted(() => window.addEventListener('keydown', handleKeydown))
onUnmounted(() => window.removeEventListener('keydown', handleKeydown))

// ... 50+ lines of boilerplate ...
</script>
```

### After (New Pattern)

```vue
<script setup>
import { useFormHandler } from '@/composables/useFormHandler'
import { useBreadcrumbs } from '@/composables/useBreadcrumbs'
import { useCheckboxToggle } from '@/composables/useCheckboxToggle'
import BaseCrudPage from '@/components/crud/BaseCrudPage.vue'
import FormField from '@/components/crud/FormField.vue'
import CheckboxGrid from '@/components/crud/CheckboxGrid.vue'

const roles = usePage().props.roles

const breadcrumbs = useBreadcrumbs({
  resource: 'users',
  resourceLabel: 'Users',
  mode: 'create'
})

const { form, submit } = useFormHandler({
  formData: { name: '', email: '', roles: [] },
  createRoute: 'users.store',
  resourceName: 'User',
  mode: 'create'
})

const { toggle } = useCheckboxToggle(form.roles)

// Done! 15 lines vs 50+ lines
</script>

<template>
  <BaseCrudPage
    title="Add user"
    description="Create a new user"
    :breadcrumbs="breadcrumbs"
    :is-processing="form.processing"
    @submit="submit"
  >
    <template #form-fields>
      <FormField label="Name" name="name" :error="form.errors.name">
        <Input v-model="form.name" />
      </FormField>
      <!-- ... -->
    </template>
  </BaseCrudPage>
</template>
```

**Hasil**: ~70% reduction in boilerplate code! 🎉

---

## 🚀 Best Practices

### 1. Selalu Gunakan Composables untuk CRUD Pages

❌ **Jangan:**
```typescript
const form = useForm({ name: '' })
const submit = () => {
  form.post(route('users.store'), {
    onSuccess: () => toast('Success'),
    onError: () => toast('Error')
  })
}
onMounted(() => window.addEventListener('keydown', handleKeydown))
// ... etc
```

✅ **Lakukan:**
```typescript
const { form, submit } = useFormHandler({
  formData: { name: '' },
  createRoute: 'users.store',
  resourceName: 'User',
  mode: 'create'
})
// Done! Keyboard shortcuts, toasts, lifecycle handled automatically
```

### 2. Gunakan BaseCrudPage untuk Layout Konsisten

❌ **Jangan:**
```vue
<AppLayout :breadcrumbs="breadcrumbs">
  <div class="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
    <HeadingSmall title="Add user" />
    <Separator />
    <form @submit.prevent="submit" class="space-y-6">
      <!-- ... -->
    </form>
  </div>
</AppLayout>
```

✅ **Lakukan:**
```vue
<BaseCrudPage
  title="Add user"
  description="Create a new user"
  :breadcrumbs="breadcrumbs"
  @submit="submit"
>
  <template #form-fields>
    <!-- ... -->
  </template>
</BaseCrudPage>
```

### 3. Gunakan FormField untuk Konsistensi

❌ **Jangan:**
```vue
<div class="grid gap-2">
  <Label for="email">Email</Label>
  <Input id="email" v-model="form.email" class="mt-1 block w-full" />
  <InputError :message="form.errors.email" />
</div>
```

✅ **Lakukan:**
```vue
<FormField label="Email" name="email" :error="form.errors.email">
  <Input v-model="form.email" />
</FormField>
```

### 4. Gunakan useComboboxSearch untuk Debounced Search

❌ **Jangan:**
```typescript
const fetchData = debounce(() => {
  router.get(route('units.create'),
    { search: searchTerm.value },
    {
      preserveScroll: true,
      only: ['vendors'],
      onSuccess: () => {
        vendors.value = usePage().props.vendors
      }
    }
  )
}, 300)

watch(searchTerm, (term) => {
  if (!term) {
    vendors.value = []
    return
  }
  fetchData()
})
```

✅ **Lakukan:**
```typescript
const { items: vendors, searchTerm } = useComboboxSearch({
  route: 'units.create',
  only: ['vendors'],
  propsKey: 'vendors'
})
// Done!
```

---

## 🎓 Examples

Lihat folder `resources/js/pages-examples/` untuk contoh lengkap:

- ✅ `Users/Create.vue` - Simple form dengan checkboxes
- ✅ `Users/Edit.vue` - Edit form dengan pre-filled data
- ✅ `Roles/Create.vue` - Form dengan permissions grid
- ✅ `Vendors/Create.vue` - Form dengan combobox search dan tags input

---

## ❓ FAQ

### Q: Bagaimana jika saya perlu custom success message?

A: Gunakan `successMessage` dan `successDescription`:

```typescript
const { form, submit } = useFormHandler({
  formData: { ... },
  createRoute: 'users.store',
  resourceName: 'User',
  mode: 'create',
  successMessage: 'Hooray!',
  successDescription: 'User created and email sent!'
})
```

### Q: Bagaimana jika saya perlu custom callback setelah success?

A: Gunakan `onSuccessCallback`:

```typescript
const { form, submit } = useFormHandler({
  formData: { ... },
  createRoute: 'users.store',
  resourceName: 'User',
  mode: 'create',
  onSuccessCallback: () => {
    console.log('Custom logic here!')
    // Navigate somewhere, show modal, etc.
  }
})
```

### Q: Bagaimana cara customize layout BaseCrudPage?

A: Gunakan slots:

```vue
<BaseCrudPage ...>
  <template #header>
    <!-- Custom header -->
  </template>

  <template #form-fields>
    <!-- Your fields -->
  </template>

  <template #submit-button>
    <Button>Custom Submit</Button>
  </template>
</BaseCrudPage>
```

### Q: Apakah saya harus migrate semua file sekaligus?

A: Tidak! Kamu bisa migrate secara bertahap. Files lama tetap bisa berjalan. Mulai dengan pages yang sering kamu edit.

### Q: Bagaimana jika form saya sangat complex?

A: Untuk form yang sangat complex dengan logic khusus, kamu tetap bisa menggunakan pattern lama. Composables ini untuk 80% use case yang standard.

---

## 📞 Support

Jika ada pertanyaan atau butuh bantuan:

1. Baca dokumentasi ini dulu (karena kamu pelupa 😉)
2. Lihat examples di `resources/js/pages-examples/`
3. Check TypeScript types untuk auto-completion
4. Ask team member atau create issue

---

## 🎯 Summary

### Composables yang Tersedia:
- ✅ `useFormHandler` - Form submission, keyboard shortcuts, toasts
- ✅ `useComboboxSearch` - Debounced search untuk combobox
- ✅ `useCheckboxToggle` - Toggle logic untuk checkboxes
- ✅ `useBreadcrumbs` - Auto-generate breadcrumbs

### Components yang Tersedia:
- ✅ `BaseCrudPage` - Layout konsisten untuk CRUD
- ✅ `FormField` - Field wrapper dengan label & error
- ✅ `ComboboxField` - Combobox dengan search
- ✅ `CheckboxGrid` - Grid checkboxes

### Benefits:
- 🚀 ~70% code reduction
- 🎯 Industry-standard patterns
- 🔧 Easy to maintain
- 📦 Reusable dan scalable
- 🧪 Easier to test
- 📝 Well-documented

**Selamat coding! 🎉**
