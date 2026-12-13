import axios from 'axios'
import type { CreateTaskDto, Statistics, TaskDto, UpdateTaskDto } from '../util/typings'

const API_BASE_URL = 'http://localhost:8080/tasks'
const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json'
    },
    withCredentials: false
})

export const taskService = {
    create: (task: CreateTaskDto) => api.post<TaskDto>('', task),
    getOpen: () => api.get<TaskDto[]>('/open'),
    getArchive: () => api.get<TaskDto[]>('/completed'),
    getLongterm: () => api.get<TaskDto[]>('/longterm'),
    update: (taskId: number, task: UpdateTaskDto) => api.put<TaskDto>(`/${taskId}`, task),
    checkOff: (taskId: number) => api.post(`/${taskId}/done`),
    delete: (taskId: number) => api.delete(`/${taskId}`),
    getStatistics: () => api.get<Statistics>('/statistics'),
}

export default api;