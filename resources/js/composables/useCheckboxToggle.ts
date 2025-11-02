/**
 * useCheckboxToggle - Reusable Checkbox Toggle Composable
 *
 * Provides toggle logic for checkbox arrays (e.g., permissions, roles).
 *
 * @example
 * ```ts
 * const form = useForm({ permissions: [1, 2, 3] })
 * const { toggle } = useCheckboxToggle(form.permissions)
 *
 * // In template:
 * <Checkbox @update:model-value="toggle(permission.id)" />
 * ```
 */

import type { Ref } from 'vue'

export interface UseCheckboxToggleOptions<T> {
  /** Reactive array to manage (e.g., form.permissions) */
  items: T[] | Ref<T[]>
  /** Comparison function to check if item exists (default: strict equality) */
  compareFn?: (a: T, b: T) => boolean
}

export function useCheckboxToggle<T = any>(
  items: T[] | Ref<T[]>,
  compareFn?: (a: T, b: T) => boolean
) {
  const defaultCompareFn = (a: T, b: T) => a === b
  const compare = compareFn || defaultCompareFn

  /**
   * Toggle an item in the array
   * - If exists, remove it
   * - If doesn't exist, add it
   */
  const toggle = (value: T) => {
    const arr = Array.isArray(items) ? items : items.value
    const index = arr.findIndex((item) => compare(item, value))

    if (index > -1) {
      // Item exists, remove it
      arr.splice(index, 1)
    } else {
      // Item doesn't exist, add it
      arr.push(value)
    }
  }

  /**
   * Check if an item is selected
   */
  const isSelected = (value: T): boolean => {
    const arr = Array.isArray(items) ? items : items.value
    return arr.some((item) => compare(item, value))
  }

  /**
   * Select all items
   */
  const selectAll = (allItems: T[]) => {
    const arr = Array.isArray(items) ? items : items.value
    arr.length = 0
    arr.push(...allItems)
  }

  /**
   * Deselect all items
   */
  const deselectAll = () => {
    const arr = Array.isArray(items) ? items : items.value
    arr.length = 0
  }

  return {
    toggle,
    isSelected,
    selectAll,
    deselectAll,
  }
}
