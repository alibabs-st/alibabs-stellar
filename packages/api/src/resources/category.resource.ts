import type { Category } from '@prisma/client'

type CategoryWithCount = Category & { _count?: { workers: number } }

export function CategoryResource(category: CategoryWithCount) {
  return {
    id: category.id,
    name: category.name,
    description: category.description,
    icon: category.icon,
    createdAt: category.createdAt,
    updatedAt: category.updatedAt,
    _count: { workers: category._count?.workers ?? 0 },
  }
}

export function CategoryCollection(categories: CategoryWithCount[]) {
  return categories.map(CategoryResource)
}
