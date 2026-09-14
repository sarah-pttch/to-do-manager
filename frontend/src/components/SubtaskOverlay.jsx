import { useState } from 'react'
import { subtaskService } from '../services/subtaskApi'
import Overlay from './Overlay'
import { useSnackbar } from '../util/snackbar/SnackbarContext'


export default function SubtaskOverlay({ taskId, isOverlayOpen, setIsOverlayOpen, setSubtasks }) {
    const [description, setDescription] = useState('')
    const { showSuccess, showError } = useSnackbar()

    const handleSubmit = async () => {
        try {
            const newSubtask = await subtaskService.create({description, taskId})
            setDescription('')
            setIsOverlayOpen(!isOverlayOpen)
            setSubtasks(prevSubtasks => [...prevSubtasks, newSubtask.data])
            showSuccess("Subtask added successfully")
        } catch (error) {
            showError("Error creating subtask: " + error)
        }
    }

    const handleCancel = () => {
        setIsOverlayOpen(!isOverlayOpen)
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