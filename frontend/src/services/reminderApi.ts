import axios from 'axios'
import type { CreateReminderDto, ReminderDto } from '../util/typings'

const API_BASE_URL = 'http://localhost:8080/reminders'
const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json'
    },
    withCredentials: false
})

export const reminderService = {
    create: (reminder: CreateReminderDto) => api.post<ReminderDto>('', reminder),
    getAll: () => api.get<ReminderDto[]>(''),
    delete: (reminderId: number) => api.delete(`/${reminderId}`)
}

export default api;