import {Chart, ArcElement, Tooltip, Legend, type ChartOptions} from 'chart.js'
import { Pie } from 'react-chartjs-2'
import type { TaskDto } from '../util/typings'

Chart.register(ArcElement, Tooltip, Legend)

interface PieChartProps {
    tasks: TaskDto[]
    label: string
}

export default function PieChart({ tasks, label }: PieChartProps) {

    const tasksPerCategory = tasks.reduce<Record<string, number>>((acc, task) => {
        acc[task.categoryName] = (acc[task.categoryName] || 0) + 1
        return acc;
    }, {})

    const labels = Object.keys(tasksPerCategory)
    const values = Object.values(tasksPerCategory)
    const backgroundColors = labels.map((_, index) =>
        `hsl(${(index * 360) / labels.length}, 70%, 60%)`
    );

    const data = {
        labels,
            datasets: [
            {
                label: label,
                data: values,
                backgroundColor: backgroundColors,
                borderWidth: 1
            }
        ]
    }

    const options: ChartOptions<'pie'> = {
        responsive: true,
        plugins: {
            legend: {
                position: 'bottom',
            },
        },
    };

    return (
        <div style={{ height: 200, width: 200 }}>
            <Pie data={data} options={options}/>
        </div>
    )
}