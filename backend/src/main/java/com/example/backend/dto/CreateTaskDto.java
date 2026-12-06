package com.example.backend.dto;

import java.time.LocalDate;

public record CreateTaskDto(
        String title,
        Integer categoryId,
        LocalDate deadline,
        String notes
) {}
