package com.example.backend.controller;

import com.example.backend.dto.CreateSubtaskDto;
import com.example.backend.dto.SubtaskDto;
import com.example.backend.service.SubtaskService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/subtasks")
public class SubtaskController {

    @Autowired
    SubtaskService subtaskService;

    @PostMapping
    public ResponseEntity<SubtaskDto> createSubtask(@RequestBody CreateSubtaskDto createSubtaskDto) {
        return new ResponseEntity<>(subtaskService.createSubtask(createSubtaskDto), HttpStatus.CREATED);
    }

    @GetMapping("/{taskId}")
    public ResponseEntity<Iterable<SubtaskDto>> getSubtasksByTaskId(@PathVariable Integer taskId) {
        return new ResponseEntity<>(subtaskService.getSubtasksByTaskId(taskId), HttpStatus.OK);
    }

    @PutMapping("/{subtaskId}")
    public ResponseEntity<Void> checkOffSubtask(@PathVariable Integer subtaskId) {
        subtaskService.checkOffSubtask(subtaskId);
        return new ResponseEntity<>(HttpStatus.OK);
    }
}
