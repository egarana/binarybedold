# ✅ Migration Checklist - Legacy ke Composables Pattern

> **Target**: Migrate dari old pattern ke new composables pattern

---

## 📋 Pre-Migration Checklist

Sebelum mulai migration, pastikan:

- [ ] Sudah baca `CRUD_COMPOSABLES_GUIDE.md`
- [ ] Sudah lihat examples di `resources/js/pages-examples/`
- [ ] Sudah bookmark `QUICK_REFERENCE.md`
- [ ] Create backup atau branch baru
- [ ] Test existing functionality

---

## 🔄 Step-by-Step Migration Process

### Step 1: Identifikasi File yang Akan di-Migrate

Buat list files yang akan di-migrate:

```
resources/js/pages/
├── [ ] Reservations/Create.vue
├── [ ] Reservations/Edit.vue
├── [ ] Roles/Create.vue
├── [ ] Roles/Edit.vue
├── [ ] Units/Create.vue
├── [ ] Units/Edit.vue
├── [ ] Users/Create.vue
├── [ ] Users/Edit.vue
├── [ ] Vendors/Create.vue
├── [ ] Vendors/Edit.vue
```

**Rekomendasi**: Mulai dari yang paling simple (e.g., Users, Roles) → yang complex (e.g., Reservations, Units)

---

### Step 2: Backup Original File

Sebelum edit file:

```bash
# Option 1: Copy ke .bak
cp resources/js/pages/Users/Create.vue resources/js/pages/Users/Create.vue.bak

# Option 2: Commit ke git
git add .
git commit -m "Before migration: Users/Create.vue"
```

---

### Step 3: Migration Steps (Per File)

#### 3.1 Replace Imports

**Before:**
```typescript
import AppLayout from '@/layouts/AppLayout.vue'
import HeadingSmall from '@/components/HeadingSmall.vue'
import InputError from '@/components/InputError.vue'
import Button from '@/components/ui/button/Button.vue'
import Input from '@/components/ui/input/Input.vue'
import Label from '@/components/ui/label/Label.vue'
import { Separator } from '@/components/ui/separator'
import { Head, useForm } from '@inertiajs/vue3'
import { onMounted, onUnmounted } from 'vue'
import { toast } from 'vue-sonner'
```

**After:**
```typescript
import { Head, usePage } from '@inertiajs/vue3'
import Input from '@/components/ui/input/Input.vue'
import BaseCrudPage from '@/components/crud/BaseCrudPage.vue'
import FormField from '@/components/crud/FormField.vue'
import { useFormHandler } from '@/composables/useFormHandler'
import { useBreadcrumbs } from '@/composables/useBreadcrumbs'
// Add other composables as needed
```

- [ ] Remove unused imports
- [ ] Add new composable imports
- [ ] Add new component imports

---

#### 3.2 Replace Breadcrumbs Logic

**Before:**
```typescript
const breadcrumbs: BreadcrumbItem[] = [
  { title: 'Users', href: '/users' },
  { title: 'Add User', href: '/users/create' }
]
```

**After:**
```typescript
const breadcrumbs = useBreadcrumbs({
  resource: 'users',
  resourceLabel: 'Users',
  mode: 'create', // or 'edit' with resourceId
})
```

- [ ] Remove manual breadcrumb definition
- [ ] Add `useBreadcrumbs()` call

---

#### 3.3 Replace Form Logic

**Before:**
```typescript
const form = useForm({
  name: '',
  email: '',
})

const submit = () => {
  form.post(route('users.store'), {
    onSuccess: () => {
      toast('User created', { ... })
    },
    onError: () => {
      toast('Error creating user', { ... })
    }
  })
}

const handleKeydown = (e: KeyboardEvent) => {
  const isMac = navigator.platform.toUpperCase().includes('MAC')
  const isSaveShortcut = (isMac && e.metaKey && e.key === 's') || (!isMac && e.ctrlKey && e.key === 's')
  if (isSaveShortcut) {
    e.preventDefault()
    submit()
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
})
```

**After:**
```typescript
const { form, submit } = useFormHandler({
  formData: {
    name: '',
    email: '',
  },
  createRoute: 'users.store',
  resourceName: 'User',
  mode: 'create',
})
```

- [ ] Remove `useForm()` call
- [ ] Remove `submit()` function
- [ ] Remove `handleKeydown()` function
- [ ] Remove `onMounted()` and `onUnmounted()`
- [ ] Add `useFormHandler()` call

---

#### 3.4 Replace Checkbox Toggle Logic (if applicable)

**Before:**
```typescript
const toggleRole = (value) => {
  if (form.roles.includes(value)) {
    form.roles = form.roles.filter(r => r !== value)
  } else {
    form.roles.push(value)
  }
}
```

**After:**
```typescript
const { toggle } = useCheckboxToggle(form.roles)
```

- [ ] Remove manual toggle function
- [ ] Add `useCheckboxToggle()` call

---

#### 3.5 Replace Combobox Search Logic (if applicable)

**Before:**
```typescript
const vendors = ref([])
const comboboxSearchTerm = ref('')

const fetchData = debounce(() => {
  router.get(route('units.create'),
    { search: comboboxSearchTerm.value },
    {
      preserveScroll: true,
      preserveState: true,
      only: ['vendors'],
      onSuccess: () => {
        vendors.value = usePage().props.vendors
      }
    }
  )
}, 300)

watch(comboboxSearchTerm, (term) => {
  if (!term) {
    vendors.value = []
    return
  }
  fetchData()
})
```

**After:**
```typescript
const { items: vendors, searchTerm: comboboxSearchTerm } = useComboboxSearch({
  route: 'units.create',
  only: ['vendors'],
  propsKey: 'vendors',
})
```

- [ ] Remove manual ref declarations
- [ ] Remove `debounce()` function
- [ ] Remove `watch()` for search term
- [ ] Add `useComboboxSearch()` call

---

#### 3.6 Replace Template Structure

**Before:**
```vue
<template>
  <Head title="Add User" />

  <AppLayout :breadcrumbs="breadcrumbs">
    <div class="flex h-full flex-1 flex-col gap-4 rounded-xl p-4 overflow-x-auto">
      <div class="flex flex-col space-y-6 min-h-full">
        <HeadingSmall title="Add user" description="..." />
        <Separator />
        <form @submit.prevent="submit" class="space-y-6 h-full flex flex-col">
          <div class="grid gap-2">
            <Label for="name">Name</Label>
            <Input id="name" v-model="form.name" />
            <InputError :message="form.errors.name" />
          </div>
          <!-- ... -->
          <div class="mt-auto text-right">
            <Button :disabled="form.processing">Save</Button>
          </div>
        </form>
      </div>
    </div>
  </AppLayout>
</template>
```

**After:**
```vue
<template>
  <Head title="Add User" />

  <BaseCrudPage
    title="Add user"
    description="..."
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

- [ ] Replace `<AppLayout>` dengan `<BaseCrudPage>`
- [ ] Remove manual layout divs
- [ ] Remove `<HeadingSmall>` dan `<Separator>`
- [ ] Remove manual `<form>` wrapper
- [ ] Replace field structure dengan `<FormField>`
- [ ] Remove manual submit button

---

### Step 4: Test Migration

Setelah migration, test:

- [ ] Page loads tanpa error
- [ ] Form fields render correctly
- [ ] Form submission works (create/update)
- [ ] Keyboard shortcut (Cmd/Ctrl+S) works
- [ ] Toast notifications appear on success/error
- [ ] Validation errors display correctly
- [ ] Breadcrumbs work correctly
- [ ] Search/combobox works (if applicable)
- [ ] Checkbox toggle works (if applicable)

---

### Step 5: Code Review

- [ ] Remove commented-out old code
- [ ] Remove unused imports
- [ ] Check TypeScript errors
- [ ] Check console for warnings
- [ ] Format code (Prettier/ESLint)
- [ ] Compare line count (should be ~30-70% less)

---

### Step 6: Commit Changes

```bash
git add resources/js/pages/Users/Create.vue
git commit -m "refactor: migrate Users/Create.vue to composables pattern

- Replace manual form handling with useFormHandler
- Replace manual breadcrumbs with useBreadcrumbs
- Replace layout with BaseCrudPage
- Replace fields with FormField
- Reduce code by ~40%
"
```

---

## 📊 Progress Tracker

### Create Pages

- [ ] Reservations/Create.vue
- [ ] Roles/Create.vue
- [ ] Units/Create.vue
- [ ] Users/Create.vue
- [ ] Vendors/Create.vue

### Edit Pages

- [ ] Reservations/Edit.vue
- [ ] Roles/Edit.vue
- [ ] Units/Edit.vue
- [ ] Users/Edit.vue
- [ ] Vendors/Edit.vue

---

## 🎯 Success Metrics

After migration, you should see:

✅ **Code Reduction**: ~30-70% less code
✅ **Consistency**: All pages follow same pattern
✅ **Maintainability**: Easier to update common logic
✅ **Type Safety**: Better TypeScript support
✅ **DX**: Better developer experience

---

## 🆘 Troubleshooting During Migration

### Issue: TypeScript errors

**Solusi**:
1. Check import paths
2. Check composable options types
3. Restart TypeScript server (VS Code: Cmd+Shift+P → "Restart TS Server")

### Issue: Form tidak submit

**Solusi**:
1. Check `@submit="submit"` di `BaseCrudPage`
2. Check route names di `useFormHandler`
3. Check console untuk errors

### Issue: Breadcrumbs tidak muncul

**Solusi**:
1. Check `resource` name (harus plural, e.g., 'users' bukan 'user')
2. Check `mode` ('create' atau 'edit')
3. Check `resourceId` untuk edit mode

---

## 📝 Notes & Tips

### Tip 1: Migrate Incrementally

Jangan migrate semua files sekaligus. Migrate per file atau per module.

### Tip 2: Keep Examples Handy

Selalu buka `resources/js/pages-examples/` saat migration.

### Tip 3: Use Git Diff

```bash
# Compare dengan example
diff resources/js/pages/Users/Create.vue resources/js/pages-examples/Users/Create.vue
```

### Tip 4: Pair Programming

Migration lebih cepat dan less error jika dilakukan berdua.

---

## 🎉 Completion

Setelah semua checklist selesai:

- [ ] Delete backup files (`.bak`)
- [ ] Update team documentation
- [ ] Share learnings dengan team
- [ ] Celebrate! 🎊

---

**Good luck dengan migration! 💪**

> Remember: Migration adalah investment. Awalnya memakan waktu, tapi long-term payoff besar! 🚀
