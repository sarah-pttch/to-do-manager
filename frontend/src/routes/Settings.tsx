import '../styles/Settings.css'
import CategoryOverlay from '../components/CategoryOverlay'
import { useCategoryStore } from '../stores/categoryStore'
import { useSnackbar } from '../util/snackbar/SnackbarContext'
import { IconContext } from 'react-icons'
import { IoTrashOutline } from 'react-icons/io5'
import type {CategoryDto} from "../util/typings.ts";

interface CategoryItemProps {
    category: CategoryDto
}

export default function Settings() {

    const categories = useCategoryStore((state) => state.categories)
    const deleteCategory = useCategoryStore((state) => state.deleteCategory)
    const { showSuccess, showError } = useSnackbar()

    const CategoryItem = ({ category }: CategoryItemProps) => {

        const removeCategory = async () => {
            try {
                await deleteCategory(category.id)
                showSuccess("Category successfully deleted")
            } catch (error) {
                showError("Error deleting category: " + error)
            }
        }

        return (
            <div className='categoryItem'>
                <p className='categoryName'>{category.name}</p>
                <button className='remove' onClick={removeCategory}>
                    <IconContext value={{ size: '1.5em' }}>
                        <IoTrashOutline/>
                    </IconContext>
                </button>
            </div>
        )
    }

    return (
        <div className='categoriesContainer'>
            <p className='title'>Categories</p>
            <div className='content'>
                {categories.map((category, index) => (
                    <CategoryItem key={index} category={category} />
                    ))}
                <CategoryOverlay />
            </div>
        </div>
    )
}