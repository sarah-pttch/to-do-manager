package com.example.backend.dto;

import com.example.backend.utils.Status;

import java.time.LocalDate;

public record TaskDto(
        Integer id,
        Status status,
        LocalDate creationDate,
        LocalDate completionDate,
        String title,
        Integer categoryId,
        String categoryName,
        LocalDate deadline,
        String notes
) {}
