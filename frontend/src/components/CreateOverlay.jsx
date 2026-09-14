import { useTaskStore } from '../stores/taskStore'
import { useState } from 'react'
import Overlay from './Overlay'
import { taskService } from '../services/taskApi'
import { useCategoryStore } from '../stores/categoryStore'
import { useSnackbar } from '../util/snackbar/SnackbarContext'

export default function CreateOverlay({ isOverlayOpen, setIsOverlayOpen }) {
    const [title, setTitle] = useState('')
    const [category, setCategory] = useState('')
    const [deadline, setDeadline] = useState('')
    const [notes, setNotes] = useState('')
    const [deadlineDisabled, setDeadlineDisabled] = useState(false)
    const addTask = useTaskStore((state) => state.addTask)
    const categories = useCategoryStore((state) => state.categories)
    const { showSuccess, showError } = useSnackbar()

    const handleSubmit = async () => {
        if (!title.trim()) {
            showError("A title is required")
            return
        }
        if (!deadline && !deadlineDisabled) {
            showError("Select a deadline or check the 'No deadline' checkbox")
            return
        }
        try {
            if (deadlineDisabled) {
                await taskService.createLongterm({title, category, notes})
            } else {
                const task = await taskService.create({title, category, deadline, notes})
                addTask(task.data)
            }
            setTitle('')
            setCategory('')
            setDeadline('')
            setNotes('')
            setDeadlineDisabled(false)
            setIsOverlayOpen(!isOverlayOpen)
            showSuccess("Task created successfully")
        } catch(error) {
            showError("Error creating task: " + error)
        }
    }

    const handleCancel = () => {
        setIsOverlayOpen(!isOverlayOpen)
        setTitle('')
        setCategory('')
        setDeadline('')
        setNotes('')
        setDeadlineDisabled(false)
    }

    return (
        <>
            <Overlay
                isOpen={isOverlayOpen}
                overlayTitle={'Create a new task'}
                buttonTitle={'Save'}
                onClose={handleCancel}
                onSave={handleSubmit}
            >
                <label>Title: </label>
                <input
                    id='title'
                    type='text'
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
                <label>Category: </label>
                <select
                    id='category'
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                >
                    <option></option>
                    {categories.map((item) => (
                        <option key={item.id} value={item.name}>{item.name}</option>
                    ))}
                </select>
                <label>Deadline: </label>
                <div className='deadlineContainer'>
                    <input
                        id='deadline'
                        type='date'
                        disabled={deadlineDisabled}
                        value={deadline}
                        min={new Date().toISOString().split('T')[0]}
                        onChange={(e) => {
                            e.target.value
                            setDeadline(e.target.value)
                        }}
                    />
                    <label>
                        <input
                            type='checkbox'
                            className='deadlineCheckbox'
                            onChange={() => setDeadlineDisabled(!deadlineDisabled)}
                        />
                        No deadline
                    </label>
                </div>
                <label>Notes:</label>
                <textarea
                    id='notes'
                    rows="5"
                    cols="50"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                />
            </Overlay>
        </>
    )
}