package com.example.backend.dto;

import com.example.backend.utils.Status;

import java.time.LocalDate;

public record UpdateTaskDto(
        Status status,
        String title,
        Integer categoryId,
        LocalDate deadline,
        String notes
) {}
