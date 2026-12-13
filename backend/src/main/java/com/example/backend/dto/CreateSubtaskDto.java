package com.example.backend.dto;

public record CreateSubtaskDto(
        String description,
        Integer taskId
) {}
