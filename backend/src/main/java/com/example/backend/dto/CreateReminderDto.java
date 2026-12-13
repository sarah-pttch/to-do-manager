package com.example.backend.dto;

import java.time.LocalDate;

public record CreateReminderDto(
        LocalDate reminderDate,
        Integer taskId,
        String taskTitle,
        LocalDate taskDeadline
) {}
