package com.example.backend.dto;

import com.example.backend.utils.Status;

import java.time.LocalDate;

public class UpdateTaskDto {
    private Status status;
    private String title;
    private String category;
    private LocalDate deadline;
    private String notes;

    public UpdateTaskDto(Status status, String title, String category, LocalDate deadline, String notes) {
        this.status = status;
        this.title = title;
        this.category = category;
        this.deadline = deadline;
        this.notes = notes;
    }

    public Status getStatus() {
        return status;
    }

    public void setStatus(Status status) {
        this.status = status;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public LocalDate getDeadline() {
        return deadline;
    }

    public void setDeadline(LocalDate deadline) {
        this.deadline = deadline;
    }

    public String getNotes() {
        return notes;
    }

    public void setNotes(String notes) {
        this.notes = notes;
    }
}
