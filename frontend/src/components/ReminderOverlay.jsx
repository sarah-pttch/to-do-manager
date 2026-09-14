import { useState } from 'react'
import Overlay from './Overlay'
import { reminderService } from '../services/reminderApi'
import { useSnackbar } from '../util/snackbar/SnackbarContext'


export default function ReminderOverlay({ item, isOverlayOpen, setIsOverlayOpen }) {
    const [reminderDate, setReminderDate] = useState('')
    const { showSuccess, showError } = useSnackbar()

    const handleSubmit = async () => {
        try {
            await reminderService.create({reminderDate, taskId: item.id, taskTitle: item.title, taskDeadline: item.deadline})
            setReminderDate('')
            setIsOverlayOpen(!isOverlayOpen)
            showSuccess("Reminder set up successfully")
        } catch (error) {
            showError("Error setting up reminder: " + error)
        }
    }

    const handleCancel = () => {
        setIsOverlayOpen(!isOverlayOpen)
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