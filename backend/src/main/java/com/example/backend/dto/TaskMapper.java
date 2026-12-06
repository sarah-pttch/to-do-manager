package com.example.backend.dto;

import com.example.backend.entity.Task;

public class TaskMapper {

    public static TaskDto toDto(Task task) {
        return new TaskDto(
                task.getId(),
                task.getStatus(),
                task.getCreationDate(),
                task.getCompletionDate(),
                task.getTitle(),
                task.getCategory().getId(),
                task.getCategory().getName(),
                task.getDeadline(),
                task.getNotes()
        );
    }
}
