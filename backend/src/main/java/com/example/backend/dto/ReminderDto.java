package com.example.backend.dto;

import java.time.LocalDate;

public record ReminderDto(
        Integer id,
        LocalDate reminderDate,
        Integer taskId,
        String taskTitle,
        LocalDate taskDeadline
) {}
