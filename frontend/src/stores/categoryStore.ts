import { create } from 'zustand'
import { categoryService } from '../services/categoryApi.ts'
import type { CategoryDto } from '../util/typings'

interface CategoryStore {
    categories: CategoryDto[]
    fetchCategories: () => Promise<void>
    addCategory: (category: CategoryDto) => void
    deleteCategory: (categoryId: number) => Promise<void>
}

export const useCategoryStore = create<CategoryStore>((set) => ({
    categories: [],
    fetchCategories: async () => {
        const data = await categoryService.getAll()
        set({ categories: data.data})
    },
    addCategory: (category) => {
        set((state) => ({ categories: [...state.categories, category] }))
    },
    deleteCategory: async (categoryId) => {
        await categoryService.delete(categoryId)
        set((state) => ({
            categories: state.categories.filter((category) => category.id !== categoryId)
        }))
    }
}))