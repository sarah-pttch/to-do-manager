package com.example.backend.service;

import com.example.backend.dto.*;
import com.example.backend.entity.Category;
import com.example.backend.entity.Task;
import com.example.backend.repository.CategoryRepository;
import com.example.backend.repository.TaskRepository;
import com.example.backend.utils.Status;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.Collection;
import java.util.stream.Collectors;
import java.util.stream.StreamSupport;

@Service
public class TaskService {

    private final TaskRepository taskRepository;
    private final CategoryRepository categoryRepository;

    @Autowired
    public TaskService(TaskRepository taskRepository, CategoryRepository categoryRepository) {
        this.taskRepository = taskRepository;
        this.categoryRepository = categoryRepository;
    }

    // creates new task
    public TaskDto createTask(CreateTaskDto createTaskDto) {
        Task task = new Task();
        Category category = categoryRepository.findById(createTaskDto.categoryId()).orElseThrow();
        task.setTitle(createTaskDto.title());
        task.setCategory(category);
        task.setCreationDate(LocalDate.now());
        task.setNotes(createTaskDto.notes());
        task.setDeadline(createTaskDto.deadline());
        Task createdTask = taskRepository.save(task);
        return TaskMapper.toDto(createdTask);
    }

    // retrieves all tasks
    public Iterable<TaskDto> getAllTasks() {
        Iterable<Task> allTasks = taskRepository.findAll();
        return StreamSupport.stream(allTasks.spliterator(), false)
                .map(TaskMapper::toDto).collect(Collectors.toList());
    }

    // retrieves all open tasks with deadline
    public Iterable<TaskDto> getAllOpenTasks() {
        Iterable<Task> allOpenTasks = taskRepository.findAllByStatus(Status.OPEN);
        return StreamSupport.stream(allOpenTasks.spliterator(), false)
                .filter((task) -> task.getDeadline() != null)
                .map(TaskMapper::toDto).collect(Collectors.toList());
    }

    // retrieves all completed tasks
    public Iterable<TaskDto> getAllCompletedTasks() {
        Iterable<Task> allCompletedTasks = taskRepository.findAllByStatus(Status.DONE);
        return StreamSupport.stream(allCompletedTasks.spliterator(), false)
                .map(TaskMapper::toDto).collect(Collectors.toList());
    }

    // retrieves all longterm tasks (without deadline)
    public Iterable<TaskDto> getAllLongtermTasks() {
        Iterable<Task> allLongtermTasks = taskRepository.findAllByStatusAndDeadline(Status.OPEN, null);
        return StreamSupport.stream(allLongtermTasks.spliterator(), false)
                .map(TaskMapper::toDto).collect(Collectors.toList());
    }

    // updates an existing task
    public TaskDto updateTask(Integer id, UpdateTaskDto updateTaskDto) {
        Task existingTask = taskRepository.findById(id).orElseThrow();
        Category category = categoryRepository.findById(updateTaskDto.categoryId()).orElseThrow();
        if (updateTaskDto.status() == Status.DONE) {
            existingTask.setStatus(updateTaskDto.status());
            existingTask.setCompletionDate(LocalDate.now());
        }
        existingTask.setCategory(category);
        existingTask.setDeadline(updateTaskDto.deadline());
        existingTask.setNotes(updateTaskDto.notes());
        return TaskMapper.toDto(taskRepository.save(existingTask));
    }

    // marks a task as done
    public void checkOffTask(Integer id) {
        Task existingTask = taskRepository.findById(id).orElseThrow();
        existingTask.setStatus(Status.DONE);
        taskRepository.save(existingTask);
    }

    // deletes a task
    public void deleteTask(Integer id) {
        taskRepository.deleteById(id);
    }

    public Statistics getStatistics() {
        Iterable<Task> allTasks = taskRepository.findAll();
        Iterable<Task> allDeadlineTasks = StreamSupport.stream(allTasks.spliterator(), false)
                .filter((task) -> task.getDeadline() != null)
                .collect(Collectors.toList());
        Iterable<Task> allCompletedTasks = taskRepository.findAllByStatus(Status.DONE);
        Iterable<Task> allCompletedDeadlineTasks = StreamSupport.stream(allCompletedTasks.spliterator(), false)
                .filter((task) -> task.getDeadline() != null)
                .collect(Collectors.toList());
        Integer numberDeadlineTasks = ((Collection<?>) allDeadlineTasks).size();
        Integer numberCompletedDeadlineTasks = ((Collection<?>) allCompletedDeadlineTasks).size();
        Long totalDays = 0L;
        Integer numberInTime = 0;
        Long daysSurpassed = 0L;
        for (Task task : allCompletedDeadlineTasks) {
            totalDays += task.getCreationDate().until(task.getCompletionDate(), ChronoUnit.DAYS);
            if (task.getCompletionDate().isBefore(task.getDeadline()) || task.getCompletionDate().isEqual(task.getDeadline())) {
                numberInTime++;
            } else {
                daysSurpassed += task.getDeadline().until(task.getCompletionDate(), ChronoUnit.DAYS);
            }
        }
        Double averageDaysSurpassed = 0.0;
        if (numberCompletedDeadlineTasks != 0) {
            averageDaysSurpassed = (double) daysSurpassed / (numberCompletedDeadlineTasks - numberInTime);
        }
        return new Statistics(numberDeadlineTasks, numberCompletedDeadlineTasks, totalDays, numberInTime, averageDaysSurpassed);
    }
}
