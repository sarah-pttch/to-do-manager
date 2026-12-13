package com.example.backend.dto;

import com.example.backend.entity.Reminder;

public class ReminderMapper {

    public static ReminderDto toDto(Reminder reminder) {
        return new ReminderDto(
                reminder.getId(),
                reminder.getReminderDate(),
                reminder.getTaskId(),
                reminder.getTaskTitle(),
                reminder.getTaskDeadline()
        );
    }
}
