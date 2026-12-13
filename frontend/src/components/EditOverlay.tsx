import { useEffect, useState } from 'react'
import Overlay from './Overlay'
import { useTaskStore } from '../stores/taskStore'
import { useCategoryStore } from '../stores/categoryStore'
import { useSnackbar } from '../util/snackbar/SnackbarContext'
import type { TaskDto } from '../util/typings'

interface EditOverlayProps {
    task: TaskDto
    isOverlayOpen: boolean
    onClose: () => void
}

export default function EditOverlay({ task, isOverlayOpen, onClose }: EditOverlayProps) {
    const [title, setTitle] = useState('')
    const [categoryId, setCategoryId] = useState<number>(-1)
    const [deadline, setDeadline] = useState('')
    const [notes, setNotes] = useState('')
    const [deadlineDisabled, setDeadlineDisabled] = useState(false)
    const updateTask = useTaskStore((state) => state.updateTask)
    const categories = useCategoryStore((state) => state.categories)
    const { showSuccess, showError } = useSnackbar()

    useEffect(() => {
        if (task !== undefined) {
            setTitle(task.title);
            setCategoryId(task.categoryId);
            if (task.deadline !== null) {
                setDeadline(task.deadline);
            } else {
                setDeadlineDisabled(true);
            }
            setNotes(task.notes);
        }
    }, [task]);

    const handleDisableDeadline = () => {
        setDeadlineDisabled(!deadlineDisabled)
        setDeadline('')
    }

    const handleSubmit = async () => {
        try {
            await updateTask(task.id, {
                status: 'open',
                title,
                categoryId,
                deadline,
                notes
            })
            setTitle('')
            setCategoryId(-1)
            setDeadline('')
            setNotes('')
            setDeadlineDisabled(false)
            onClose()
            showSuccess("Task updated successfully")
        } catch(error) {
            showError("Error updating task: " + error)
        }
    }

    const handleCancel = () => {
        onClose()
        setTitle(task.title);
        setCategoryId(task.categoryId);
        if (task.deadline !== null) {
            setDeadline(task.deadline);
        } else {
            setDeadlineDisabled(true);
        }
        setNotes(task.notes);
    }

    return (
        <>
            <Overlay
                isOpen={isOverlayOpen}
                overlayTitle={'Edit task'}
                buttonTitle={'Save'}
                onClose={handleCancel}
                onSave={handleSubmit}
            >
                <label>Title: </label>
                <input
                    id='title'
                    type='text'
                    value={title}
                    required
                    onChange={(e) => setTitle(e.target.value)}
                />
                <label>Category: </label>
                <select
                    id='category'
                    value={categoryId === -1 ? '' : categoryId}
                    required
                    onChange={(e) =>
                        setCategoryId(e.target.value === '' ? -1 : Number(e.target.value))
                    }
                >
                    <option></option>
                    {categories.map((item) => (
                        <option key={item.id} value={item.id}>{item.name}</option>
                    ))}
                </select>
                <label>Deadline: </label>
                <div className='deadlineContainer'>
                    <input
                        id='deadline'
                        type='date'
                        disabled={deadlineDisabled}
                        value={deadline}
                        onChange={(e) => setDeadline(e.target.value)}
                    />
                    <label>
                        <input
                            type='checkbox'
                            className='deadlineCheckbox'
                            checked={deadlineDisabled}
                            onChange={handleDisableDeadline}
                        />
                        No deadline
                    </label>
                </div>
                <label>Notes:</label>
                <textarea
                    id='notes'
                    rows={5}
                    cols={50}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                />
            </Overlay>
        </>
    )
}