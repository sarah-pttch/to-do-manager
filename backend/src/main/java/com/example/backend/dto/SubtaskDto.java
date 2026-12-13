package com.example.backend.dto;

import com.example.backend.utils.Status;

public record SubtaskDto(
        Integer id,
        Status status,
        String description,
        Integer taskId
) {}
