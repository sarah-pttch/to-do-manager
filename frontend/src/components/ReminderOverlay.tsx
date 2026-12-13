import { useState } from 'react'
import Overlay from './Overlay'
import { reminderService } from '../services/reminderApi'
import { useSnackbar } from '../util/snackbar/SnackbarContext'
import type { TaskDto } from '../util/typings'

interface ReminderOverlayProps {
    task: TaskDto
    isOverlayOpen: boolean
    onClose: () => void
}

export default function ReminderOverlay({ task, isOverlayOpen, onClose }: ReminderOverlayProps) {
    const [reminderDate, setReminderDate] = useState('')
    const { showSuccess, showError } = useSnackbar()

    const handleSubmit = async () => {
        try {
            await reminderService.create({reminderDate, taskId: task.id, taskTitle: task.title, taskDeadline: task.deadline!})
            setReminderDate('')
            onClose()
            showSuccess("Reminder set up successfully")
        } catch (error) {
            showError("Error setting up reminder: " + error)
        }
    }

    const handleCancel = () => {
        onClose()
        setReminderDate('')
    }

    return (
        <>
            <Overlay
                isOpen={isOverlayOpen}
                overlayTitle={'Set up a reminder'}
                buttonTitle={'Save'}
                onClose={handleCancel}
                onSave={handleSubmit}
            >
                <label>Reminder date: </label>
                <input
                    id='reminderDate'
                    type='date'
                    value={reminderDate}
                    onChange={(e) => setReminderDate(e.target.value)}
                />
            </Overlay>
        </>
    )
}