import { create } from 'zustand'
import { taskService } from '../services/taskApi.ts'
import type { TaskDto, UpdateTaskDto} from '../util/typings'

interface TaskStore {
    tasks: TaskDto[]
    fetchTasks: () => Promise<void>
    addTask: (task: TaskDto) => void
    updateTask: (taskId: number, taskData: UpdateTaskDto) => Promise<void>
    checkOffTask: (taskId: number) => Promise<void>
    deleteTask: (taskId: number) => Promise<void>
}

export const useTaskStore = create<TaskStore>((set) => ({
    tasks: [],
    fetchTasks: async () => {
        const data = await taskService.getOpen()
        set({ tasks: data.data })
    },
    addTask: (task) => {
        set((state) => ({ tasks: [...state.tasks, task] }))
    },
    updateTask: async (taskId, taskData) => {
        const updatedTask = await taskService.update(taskId, taskData)
        if (taskData.deadline === '') {
            set((state) => ({
                tasks: state.tasks.filter((task) => task.id !== taskId)
            }))
        } else {
            set((state) => ({
                tasks: state.tasks.map((task) => task.id === taskId ? updatedTask.data : task)
            }))
        }
    },
    checkOffTask: async (taskId) => {
        await taskService.checkOff(taskId)
        set((state) => ({
            tasks: state.tasks.filter((task) => task.id !== taskId)
        }))
    },
    deleteTask: async (taskId) => {
        await taskService.delete(taskId)
        set((state) => ({
            tasks: state.tasks.filter((task) => task.id !== taskId)
        }))
    }
}))