package com.example.backend.controller;

import com.example.backend.dto.CreateTaskDto;
import com.example.backend.dto.Statistics;
import com.example.backend.dto.TaskDto;
import com.example.backend.dto.UpdateTaskDto;
import com.example.backend.service.TaskService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/tasks")
public class TaskController {

    @Autowired
    TaskService taskService;

    @PostMapping
    public ResponseEntity<TaskDto> createTask(@RequestBody CreateTaskDto createTaskDto) {
        return new ResponseEntity<>(taskService.createTask(createTaskDto), HttpStatus.CREATED);
    }

    @GetMapping
    public ResponseEntity<Iterable<TaskDto>> getAllTasks() {
        return new ResponseEntity<>(taskService.getAllTasks(), HttpStatus.OK);
    }

    @GetMapping("/open")
    public ResponseEntity<Iterable<TaskDto>> getAllOpenTasks() {
        return new ResponseEntity<>(taskService.getAllOpenTasks(), HttpStatus.OK);
    }

    @GetMapping("/completed")
    public ResponseEntity<Iterable<TaskDto>> getAllCompletedTasks() {
        return new ResponseEntity<>(taskService.getAllCompletedTasks(), HttpStatus.OK);
    }

    @GetMapping("/longterm")
    public ResponseEntity<Iterable<TaskDto>> getAllLongtermTasks() {
        return new ResponseEntity<>(taskService.getAllLongtermTasks(), HttpStatus.OK);
    }

    @PutMapping("/{id}")
    public ResponseEntity<TaskDto> updateTask(@PathVariable Integer id, @RequestBody UpdateTaskDto updateTaskDto) {
        return new ResponseEntity<>(taskService.updateTask(id, updateTaskDto), HttpStatus.OK);
    }

    @PostMapping("/{id}/done")
    public ResponseEntity<Void> checkOffTask(@PathVariable Integer id) {
        taskService.checkOffTask(id);
        return new ResponseEntity<>(HttpStatus.OK);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTask(@PathVariable Integer id) {
        taskService.deleteTask(id);
        return new ResponseEntity<>(HttpStatus.OK);
    }

    @GetMapping("/statistics")
    public ResponseEntity<Statistics> getStatistics() {
        return new ResponseEntity<>(taskService.getStatistics(), HttpStatus.OK);
    }
}
