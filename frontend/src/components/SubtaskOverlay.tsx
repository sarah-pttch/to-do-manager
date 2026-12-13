import { type Dispatch, type SetStateAction, useState } from 'react'
import { subtaskService } from '../services/subtaskApi'
import Overlay from './Overlay'
import { useSnackbar } from '../util/snackbar/SnackbarContext'
import type { SubtaskDto } from '../util/typings'

interface SubtaskOverlayProps {
    taskId: number
    isOverlayOpen: boolean
    onClose: () => void
    setSubtasks: Dispatch<SetStateAction<SubtaskDto[]>>
}

export default function SubtaskOverlay({ taskId, isOverlayOpen, onClose, setSubtasks }: SubtaskOverlayProps) {
    const [description, setDescription] = useState('')
    const { showSuccess, showError } = useSnackbar()

    const handleSubmit = async () => {
        try {
            const newSubtask = await subtaskService.create({description, taskId})
            setDescription('')
            onClose()
            setSubtasks(prevSubtasks => [...prevSubtasks, newSubtask.data])
            showSuccess("Subtask added successfully")
        } catch (error) {
            showError("Error creating subtask: " + error)
        }
    }

    const handleCancel = () => {
        onClose()
        setDescription('')
    }

    return (
        <>
            <Overlay
                isOpen={isOverlayOpen}
                overlayTitle={'Add a subtask'}
                buttonTitle={'Save'}
                onClose={handleCancel}
                onSave={handleSubmit}
            >
                <label>Description: </label>
                <input
                    id='description'
                    type='text'
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />
            </Overlay>
        </>
    )
}