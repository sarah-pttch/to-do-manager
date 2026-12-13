package com.example.backend.dto;

import com.example.backend.entity.Subtask;

public class SubtaskMapper {

    public static SubtaskDto toDto(Subtask subtask) {
        return new SubtaskDto(
                subtask.getId(),
                subtask.getStatus(),
                subtask.getDescription(),
                subtask.getTaskId()
        );
    }
}
