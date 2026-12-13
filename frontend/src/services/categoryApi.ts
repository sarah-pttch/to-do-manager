import axios from 'axios'
import type {CategoryDto, CreateCategoryDto} from '../util/typings'

const API_BASE_URL = 'http://localhost:8080/categories'
const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json'
    },
    withCredentials: false
})

export const categoryService = {
    create: (category: CreateCategoryDto) => api.post<CategoryDto>('', category),
    getAll: () => api.get<CategoryDto[]>(''),
    delete: (categoryId: number) => api.delete(`/${categoryId}`)
}

export default api;