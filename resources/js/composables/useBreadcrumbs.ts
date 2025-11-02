/**
 * useBreadcrumbs - Reusable Breadcrumb Generator
 *
 * Generates breadcrumbs for CRUD pages automatically.
 *
 * @example
 * ```ts
 * const breadcrumbs = useBreadcrumbs({
 *   resource: 'users',
 *   resourceLabel: 'Users',
 *   mode: 'create'
 * })
 * // Result: [{ title: 'Users', href: '/users' }, { title: 'Add User', href: '/users/create' }]
 * ```
 */

import type { BreadcrumbItem } from '@/types'

export interface UseBreadcrumbsOptions {
  /** Resource name (e.g., 'users', 'roles') */
  resource: string
  /** Resource display label (e.g., 'Users', 'Roles') */
  resourceLabel: string
  /** Page mode: 'create', 'edit', 'show', or custom */
  mode: 'create' | 'edit' | 'show' | 'custom'
  /** Resource ID for edit/show mode */
  resourceId?: number | string
  /** Custom breadcrumb for the current page (overrides auto-generated) */
  customCrumb?: BreadcrumbItem
  /** Additional breadcrumbs to prepend */
  prependCrumbs?: BreadcrumbItem[]
}

export function useBreadcrumbs(options: UseBreadcrumbsOptions): BreadcrumbItem[] {
  const {
    resource,
    resourceLabel,
    mode,
    resourceId,
    customCrumb,
    prependCrumbs = [],
  } = options

  const breadcrumbs: BreadcrumbItem[] = [...prependCrumbs]

  // Add resource index page
  breadcrumbs.push({
    title: resourceLabel,
    href: `/${resource}`,
  })

  // Add current page based on mode
  if (customCrumb) {
    breadcrumbs.push(customCrumb)
  } else {
    let currentPage: BreadcrumbItem

    switch (mode) {
      case 'create':
        currentPage = {
          title: `Add ${resourceLabel.slice(0, -1)}`, // Remove 's' for singular
          href: `/${resource}/create`,
        }
        break

      case 'edit':
        if (!resourceId) {
          throw new Error('resourceId is required for edit mode')
        }
        currentPage = {
          title: `Edit ${resourceLabel.slice(0, -1)}`,
          href: route(`${resource}.edit`, resourceId),
        }
        break

      case 'show':
        if (!resourceId) {
          throw new Error('resourceId is required for show mode')
        }
        currentPage = {
          title: `View ${resourceLabel.slice(0, -1)}`,
          href: route(`${resource}.show`, resourceId),
        }
        break

      case 'custom':
        throw new Error('customCrumb must be provided for custom mode')

      default:
        throw new Error(`Invalid mode: ${mode}`)
    }

    breadcrumbs.push(currentPage)
  }

  return breadcrumbs
}
