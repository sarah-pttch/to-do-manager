import '../styles/Overlay.css'
import ReactDOM from 'react-dom'
import { useState } from 'react'
import { reminderService } from '../services/reminderApi'
import type {ReminderDto} from '../util/typings'

interface ReminderProps {
    reminder: ReminderDto
}

export default function Reminder({ reminder }: ReminderProps) {

    const [isOpen, setIsOpen] = useState(true)

    const onClose = async () => {
        setIsOpen(false)
        reminderService.delete(reminder.id)
    }

    return ReactDOM.createPortal(
        <>
            {isOpen && (
                <div className='overlayContainer'>
                    <div className='overlayBackground'></div>
                    <div className='overlay'>
                        <p className='overlayTitle'>!Reminder!</p>
                        <div className='overlayContent center'>
                            <div>Don't forget this task:</div>
                            <div className='bold'>{reminder.taskTitle}</div>
                            <div>The task's deadline is on</div>
                            <div className='bold'>{reminder.taskDeadline}</div>
                        </div>
                        <div className='overlayButtons center'>
                            <button onClick={onClose}>OK</button>
                        </div>
                    </div>
                </div>
            )}
        </>,
        document.body
    )
}