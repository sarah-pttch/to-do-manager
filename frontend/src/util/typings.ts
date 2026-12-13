export interface CreateTaskDto {
    title: string
    categoryId: number
    deadline: string | null
    notes: string
}

export interface UpdateTaskDto {
    status: 'open' | 'done'
    title: string
    categoryId: number
    deadline: string | null
    notes: string
}

export interface TaskDto {
    id: number
    status: 'open' | 'done'
    creationDate: string
    completionDate: string | null
    title: string
    categoryId: number
    categoryName: string
    deadline: string | null
    notes: string
}

export interface CreateCategoryDto {
    name: string
}

export interface CategoryDto {
    id: number
    name: string
}

export interface CreateReminderDto {
    reminderDate: string
    taskId: number
    taskTitle: string
    taskDeadline: string
}

export interface ReminderDto {
    id: number
    reminderDate: string
    taskId: number
    taskTitle: string
    taskDeadline: string
}

export interface CreateSubtaskDto {
    description: string
    taskId: number
}

export interface SubtaskDto {
    id: number
    status: 'open' | 'done'
    description: string
    taskId: number
}

export interface Statistics {
    numberTasks: number
    numberCompletedTasks: number
    totalDays: number
    numberInTime: number
    averageDaysSurpassed: number
}

export type Severity = 'success' | 'error' | 'info' | 'warning'

export interface SnackbarState {
    open: boolean
    message: string
    severity: Severity
}