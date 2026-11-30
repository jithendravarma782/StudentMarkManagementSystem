package com.studentmarks.management.controller;

import com.studentmarks.management.dto.StudentMarkDTO;
import com.studentmarks.management.service.MarkService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/v1/marks")
@Validated
public class MarkController {
    private final MarkService service;
    public MarkController(MarkService service) { this.service = service; }

    @PostMapping public ResponseEntity<StudentMarkDTO> create(@Valid @RequestBody StudentMarkDTO dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.createMark(dto));
    }
    @GetMapping public ResponseEntity<List<StudentMarkDTO>> getAll() { return ResponseEntity.ok(service.getAllMarks()); }
    @GetMapping("/{studentId}") public ResponseEntity<StudentMarkDTO> getById(@PathVariable Integer studentId) {
        return ResponseEntity.ok(service.getMarkById(studentId));
    }
    @PutMapping("/{studentId}") public ResponseEntity<StudentMarkDTO> update(@PathVariable Integer studentId, @Valid @RequestBody StudentMarkDTO dto) {
        return ResponseEntity.ok(service.updateMark(studentId, dto));
    }
    @DeleteMapping("/{studentId}") public ResponseEntity<Void> delete(@PathVariable Integer studentId) {
        service.deleteMark(studentId); return ResponseEntity.noContent().build();
    }
    @GetMapping("/reports/threshold") public ResponseEntity<List<StudentMarkDTO>> threshold(
            @RequestParam @Min(0) @Max(100) Integer minMarks) {
        return ResponseEntity.ok(service.getByThreshold(minMarks));
    }
    @GetMapping("/reports/subject") public ResponseEntity<List<StudentMarkDTO>> subject(@RequestParam @NotBlank String subject) {
        return ResponseEntity.ok(service.getBySubject(subject));
    }
    @GetMapping("/reports/top") public ResponseEntity<List<StudentMarkDTO>> top(
            @RequestParam(defaultValue = "5") @Min(1) @Max(100) Integer limit) {
        return ResponseEntity.ok(service.getTopScorers(limit));
    }
}
