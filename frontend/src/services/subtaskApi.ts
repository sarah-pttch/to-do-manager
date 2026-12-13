import axios from 'axios'
import type {CreateSubtaskDto, SubtaskDto} from "../util/typings.ts";

const API_BASE_URL = 'http://localhost:8080/subtasks'
const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json'
    },
    withCredentials: false
})

export const subtaskService = {
    create: (subtask: CreateSubtaskDto) => api.post<SubtaskDto>('', subtask),
    getAllByTaskId: (taskId: number) => api.get<SubtaskDto[]>(`/${taskId}`),
    checkOffSubtask: (subtaskId: number) => api.put(`/${subtaskId}`),
}

export default api;