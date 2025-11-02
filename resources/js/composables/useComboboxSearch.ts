/**
 * useComboboxSearch - Reusable Combobox Search Composable
 *
 * Handles debounced search with Inertia partial reload for combobox components.
 *
 * @example
 * ```ts
 * const {
 *   items: vendors,
 *   searchTerm: comboboxSearchTerm,
 *   isLoading
 * } = useComboboxSearch({
 *   route: 'units.create',
 *   only: ['vendors'],
 *   propsKey: 'vendors',
 *   debounceMs: 300
 * })
 * ```
 */

import { ref, watch } from 'vue'
import { router, usePage } from '@inertiajs/vue3'
import { debounce } from 'lodash-es'
import type { Ref } from 'vue'

export interface UseComboboxSearchOptions {
  /** Route name to fetch data from (e.g., 'units.create', 'vendors.edit') */
  route: string
  /** Route parameters (e.g., { id: 1 } for edit routes) */
  routeParams?: Record<string, any>
  /** Only reload these props (for Inertia partial reload) */
  only: string[]
  /** Key in usePage().props where the fetched data is stored */
  propsKey: string
  /** Debounce delay in milliseconds */
  debounceMs?: number
  /** Preserve scroll position during fetch */
  preserveScroll?: boolean
  /** Preserve component state during fetch */
  preserveState?: boolean
}

export function useComboboxSearch<T = any>(
  options: UseComboboxSearchOptions
) {
  const {
    route: routeName,
    routeParams = {},
    only,
    propsKey,
    debounceMs = 300,
    preserveScroll = true,
    preserveState = true,
  } = options

  const items = ref<T[]>([]) as Ref<T[]>
  const searchTerm = ref('')
  const isLoading = ref(false)

  const fetchData = debounce(() => {
    isLoading.value = true

    const url = Object.keys(routeParams).length > 0
      ? route(routeName, routeParams)
      : route(routeName)

    router.get(
      url,
      { search: searchTerm.value },
      {
        preserveScroll,
        preserveState,
        only,
        onSuccess: () => {
          const page = usePage()
          const newProps = page.props[propsKey] as T[] ?? []
          items.value = newProps
        },
        onFinish: () => {
          isLoading.value = false
        },
      }
    )
  }, debounceMs)

  watch(searchTerm, (term) => {
    if (!term || term.trim() === '') {
      items.value = []
      isLoading.value = false
      return
    }
    fetchData()
  })

  return {
    items,
    searchTerm,
    isLoading,
    fetchData,
  }
}
