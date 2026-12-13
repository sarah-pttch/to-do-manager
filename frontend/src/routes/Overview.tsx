import '../styles/Overview.css'
import Slider from '../components/Slider'
import List from '../components/List'
import { useEffect, useState } from 'react'
import { useTaskStore } from '../stores/taskStore'
import { reminderService } from '../services/reminderApi'
import Reminder from '../components/Reminder'
import TaskDetails from '../components/TaskDetails'
import type { ReminderDto } from '../util/typings'

export default function Overview() {

    const tasks = useTaskStore((state) => state.tasks)
    const [reminders, setReminders] = useState<ReminderDto[]>([])
    const retrieveData = async () => {
        try {
            const reminderData = await reminderService.getAll()
            setReminders(reminderData.data)
        } catch (error) {
            console.error("Reminders could not be loaded", error)
        }
    }
    const [selectedTask, setSelectedTask] = useState(-1)
    const [detailsVisible, setDetailsVisible] = useState(false)

    useEffect(() => {
        retrieveData()
    }, []);

    return (
        <div className='overviewContainer'>
            <Slider tasks={tasks} setSelectedTask={setSelectedTask} openDetails={() => setDetailsVisible(true)} />
            <div className='container'>
                <List data={tasks} setSelectedTask={setSelectedTask} openDetails={() => setDetailsVisible(true)} />
                <TaskDetails taskId={selectedTask} visible={detailsVisible} onClose={() => setDetailsVisible(false)} onDelete={() => setSelectedTask(-1)} />
            </div>
            {reminders.map(reminder => (
                    <Reminder reminder={reminder} />
                ))
            }
        </div>
    )
}