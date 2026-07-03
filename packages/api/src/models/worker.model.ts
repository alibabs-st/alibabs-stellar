import type { Worker, Category, User, Location } from '@prisma/client'

type WorkerWithRelations = Worker & {
  category: Category
  curator: User | null
  location: Location | null
}

export function formatWorker(worker: WorkerWithRelations) {
  const { curatorId, categoryId, locationId, searchVector, ...rest } = worker as any
  return {
    ...rest,
    category: { id: worker.category.id, name: worker.category.name },
    curator: worker.curator ? {
      id: worker.curator.id,
      firstName: worker.curator.firstName,
      lastName: worker.curator.lastName,
      avatar: worker.curator.avatar,
    } : null,
    // Flatten location to a display string for the frontend
    location: worker.location
      ? [worker.location.city, worker.location.state, worker.location.country].filter(Boolean).join(', ')
      : null,
  }
}
