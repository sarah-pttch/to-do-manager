package com.example.backend.entity;

import com.example.backend.utils.Status;
import jakarta.persistence.*;

import java.time.LocalDate;
import java.util.Objects;

@Entity
public class Task {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Status status = Status.OPEN;
    private LocalDate creationDate;
    private LocalDate completionDate;
    @Column(nullable = false)
    private String title;
    @ManyToOne
    @JoinColumn(name = "category_id")
    private Category category;
    private LocalDate deadline;
    private String notes;

    public Task() {}

    public Task(String title, Category category, LocalDate deadline, String notes) {
        this.creationDate = LocalDate.now();
        this.completionDate = null;
        this.title = title;
        this.category = category;
        this.deadline = deadline;
        this.notes = notes;
    }

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public Status getStatus() {
        return status;
    }

    public void setStatus(Status status) {
        this.status = status;
    }

    public LocalDate getCreationDate() {
        return creationDate;
    }

    public void setCreationDate(LocalDate creationDate) {
        this.creationDate = creationDate;
    }

    public LocalDate getCompletionDate() {
        return completionDate;
    }

    public void setCompletionDate(LocalDate completionDate) {
        this.completionDate = completionDate;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public Category getCategory() {
        return category;
    }

    public void setCategory(Category category) {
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

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        Task task = (Task) o;
        return Objects.equals(id, task.id) && Objects.equals(status, task.status) && Objects.equals(creationDate, task.creationDate) && Objects.equals(completionDate, task.completionDate) && Objects.equals(title, task.title) && Objects.equals(category, task.category) && Objects.equals(deadline, task.deadline) && Objects.equals(notes, task.notes);
    }

    @Override
    public int hashCode() {
        return Objects.hash(id, status, creationDate, completionDate, title, category, deadline, notes);
    }

    @Override
    public String toString() {
        return "Task{" +
                "id=" + id +
                ", status='" + status + '\'' +
                ", creationDate=" + creationDate +
                ", completionDate=" + completionDate +
                ", title='" + title + '\'' +
                ", category='" + category + '\'' +
                ", deadline=" + deadline +
                ", notes='" + notes + '\'' +
                '}';
    }
}
