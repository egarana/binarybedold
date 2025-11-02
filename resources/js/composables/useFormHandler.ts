/**
 * useFormHandler - Reusable Form Handler Composable
 *
 * Handles form submission, keyboard shortcuts (Cmd/Ctrl+S), and toast notifications
 * for Create and Edit pages.
 *
 * @example
 * ```ts
 * const { submit, form } = useFormHandler({
 *   formData: { name: '', email: '' },
 *   createRoute: 'users.store',
 *   updateRoute: 'users.update',
 *   resourceId: user?.id,
 *   resourceName: 'User',
 *   mode: 'create'
 * })
 * ```
 */

import { useForm } from '@inertiajs/vue3'
import { onMounted, onUnmounted } from 'vue'
import { toast } from 'vue-sonner'
import type { InertiaForm } from '@inertiajs/vue3'

export interface UseFormHandlerOptions<T> {
  /** Initial form data */
  formData: T
  /** Route name for creating resource (e.g., 'users.store') */
  createRoute?: string
  /** Route name for updating resource (e.g., 'users.update') */
  updateRoute?: string
  /** Resource ID for update mode */
  resourceId?: number | string
  /** Resource name for toast messages (e.g., 'User', 'Role') */
  resourceName: string
  /** Form mode: 'create' or 'edit' */
  mode?: 'create' | 'edit'
  /** Preserve scroll on success */
  preserveScroll?: boolean
  /** Custom success callback */
  onSuccessCallback?: () => void
  /** Custom error callback */
  onErrorCallback?: (errors: any) => void
  /** Custom success message */
  successMessage?: string
  /** Custom success description */
  successDescription?: string
  /** Custom error message */
  errorMessage?: string
  /** Custom error description */
  errorDescription?: string
}

export function useFormHandler<T extends Record<string, any>>(
  options: UseFormHandlerOptions<T>
) {
  const {
    formData,
    createRoute,
    updateRoute,
    resourceId,
    resourceName,
    mode = 'create',
    preserveScroll = false,
    onSuccessCallback,
    onErrorCallback,
    successMessage,
    successDescription,
    errorMessage,
    errorDescription,
  } = options

  const form = useForm(formData) as InertiaForm<T>

  const isCreateMode = mode === 'create'
  const routeName = isCreateMode ? createRoute : updateRoute

  if (!routeName) {
    throw new Error(
      `${isCreateMode ? 'createRoute' : 'updateRoute'} must be provided for ${mode} mode`
    )
  }

  const submit = () => {
    const method = isCreateMode ? 'post' : 'put'
    const url = isCreateMode
      ? route(routeName)
      : route(routeName, resourceId!)

    form[method](url, {
      preserveScroll,
      onSuccess: () => {
        toast(
          successMessage || `${resourceName} ${isCreateMode ? 'created' : 'updated'}`,
          {
            description:
              successDescription ||
              `The ${resourceName.toLowerCase()} has been ${isCreateMode ? 'created' : 'updated'} successfully`,
            action: { label: 'Close' },
          }
        )
        onSuccessCallback?.()
      },
      onError: (errors) => {
        toast(
          errorMessage || `Error ${isCreateMode ? 'creating' : 'updating'} ${resourceName.toLowerCase()}`,
          {
            description:
              errorDescription || 'Something went wrong, please try again',
            class: 'toast-destructive',
            action: { label: 'Close' },
          }
        )
        onErrorCallback?.(errors)
      },
    })
  }

  /**
   * Handle keyboard shortcuts (Cmd/Ctrl + S to submit)
   */
  const handleKeydown = (e: KeyboardEvent) => {
    const isMac = navigator.platform.toUpperCase().includes('MAC')
    const isSaveShortcut =
      (isMac && e.metaKey && e.key === 's') ||
      (!isMac && e.ctrlKey && e.key === 's')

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

  return {
    form,
    submit,
    handleKeydown,
  }
}
