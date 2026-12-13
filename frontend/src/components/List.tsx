import '../styles/List.css'
import {
    type ChangeEvent, type Dispatch, type SetStateAction,
    useEffect, useState
} from 'react'
import { useCategoryStore } from '../stores/categoryStore'
import type { TaskDto } from '../util/typings'

interface ListProps {
    data: TaskDto[]
    setSelectedTask: Dispatch<SetStateAction<number>>
    openDetails: () => void
}

interface ListItemProps {
    dataItem: TaskDto
}

export default function List({ data, setSelectedTask, openDetails }: ListProps) {

    const [listedData, setListedData] = useState<TaskDto[]>([])
    const [filterActive, setFilterActive] = useState(false)
    const [categoryFilter, setCategoryFilter] = useState('')
    const [sorting, setSorting] = useState('')
    const [isProcessing, setIsProcessing] = useState(false)
    const categories = useCategoryStore((state) => state.categories)

    const ListItem = ({ dataItem }: ListItemProps) => {

        const handleClick = (dataItem: TaskDto) => {
            setSelectedTask(dataItem.id)
            openDetails()
        }

        const daysUntilDeadline = (deadline: string) => {
            const today = new Date()
            const taskDate = new Date(deadline)
            return Math.round((taskDate.getTime() - today.getTime()) / 86400000) + 1
        }

        return (
            <li className='listItem' onClick={() => handleClick(dataItem)}>
                <div className='listItemComponent'>{dataItem.title}</div>
                <div className='listItemComponent itemDeadline'>
                    {dataItem.deadline} ({daysUntilDeadline(dataItem.deadline!)} days left)
                </div>
            </li>
        )
    }

    const filter = (e: ChangeEvent<HTMLSelectElement>) => {
        setIsProcessing(true)
        setSorting('')
        if (e.target.value === 'Select category filter...') {
            setCategoryFilter('')
            setListedData(data)
            setFilterActive(false)
        } else {
            setCategoryFilter(e.target.value)
            setListedData(data.filter((item) => item.categoryName === e.target.value))
            setFilterActive(true)
        }
        setIsProcessing(false)
    }

    const sort = (e: ChangeEvent<HTMLSelectElement>) => {
        setIsProcessing(true)
        if (e.target.value === 'Sort by...') {
            setSorting('')
        } else {
            setSorting(e.target.value)
            if (e.target.value === 'Deadline') {
                setListedData(listedData.sort((a, b) => Date.parse(a.deadline!) - Date.parse(b.deadline!)))
            } else {
                setListedData(listedData.sort((a, b) => Date.parse(a.creationDate) - Date.parse(b.creationDate)))
            }
        }
        setIsProcessing(false)
    }

    useEffect(() => {
        setListedData(data)
        setSorting('')
        if (filterActive) {
            setListedData(data.filter((item) => item.categoryName === categoryFilter))
        }
    }, [data]);

    if (data.length === 0) return (
        <div className='listContainer'>
            <p className='listTitle'>List of tasks</p>
            <div>No open tasks. Good job!</div>
        </div>
    )

    return (
        <div className='listContainer'>
            <div className='selectContainer'>
                <select
                    className='topSelect'
                    id='sorting'
                    value={sorting}
                    onChange={sort}
                >
                    <option>Sort by...</option>
                    <option>Creation date</option>
                    <option>Deadline</option>
                </select>
                <select
                    className='topSelect'
                    id='categoryFilter'
                    value={categoryFilter}
                    onChange={filter}
                >
                    <option>Select category filter...</option>
                    {categories.map((item) => (
                        <option key={item.id} value={item.id}>{item.name}</option>
                    ))}
                </select>
            </div>
            <p className='listTitle'>List of Tasks</p>
            <div className='listContent'>
                <div className='listItemsContainer'>
                    {isProcessing ? (
                        <div className='alternatives'>Processing...</div>
                    ) : (
                        listedData.length > 0 ? (
                            listedData.map((item, index) => (
                                <ListItem key={index} dataItem={item}/>
                            ))
                        ) : (
                            <div className='alternatives'>No matches found</div>
                        )
                    )}
                </div>
            </div>
        </div>
    )
}