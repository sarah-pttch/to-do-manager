package com.example.backend.repository;

import com.example.backend.entity.Task;
import com.example.backend.utils.Status;
import org.springframework.data.repository.CrudRepository;

import java.time.LocalDate;

public interface TaskRepository extends CrudRepository<Task, Integer> {
    Iterable<Task> findAllByStatus(Status status);
    Iterable<Task> findAllByStatusAndDeadline(Status status, LocalDate deadline);
}
