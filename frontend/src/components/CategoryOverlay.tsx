import { useState } from 'react'
import { categoryService } from '../services/categoryApi'
import Overlay from './Overlay.tsx'
import { useCategoryStore } from '../stores/categoryStore'
import { useSnackbar } from '../util/snackbar/SnackbarContext'


export default function CategoryOverlay() {
    const addCategory = useCategoryStore((state) => state.addCategory)
    const [isOverlayOpen, setIsOverlayOpen] = useState(false);
    const [name, setName] = useState('')
    const { showSuccess, showError } = useSnackbar()

    const handleSubmit = async () => {
        try {
            const category = await categoryService.create({name})
            addCategory(category.data)
            setName('')
            setIsOverlayOpen(!isOverlayOpen)
            showSuccess("Category created successfully")
        } catch (error) {
            showError("Error creating category: " + error)
        }
    }

    const handleCancel = () => {
        setIsOverlayOpen(!isOverlayOpen)
        setName('')
    }

    return (
        <>
            <button
                className='overlayButton'
                onClick={() => setIsOverlayOpen(!isOverlayOpen)}
            >
                Add category
            </button>
            <Overlay
                isOpen={isOverlayOpen}
                overlayTitle={'Create a new category'}
                buttonTitle={'Save'}
                onClose={handleCancel}
                onSave={handleSubmit}
            >
                <label>Name: </label>
                <input
                    id='name'
                    type='text'
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
            </Overlay>
        </>
    )
}