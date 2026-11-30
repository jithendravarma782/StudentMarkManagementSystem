package com.studentmarks.management.service.impl;

import com.studentmarks.management.dto.StudentMarkDTO;
import com.studentmarks.management.entity.StudentMark;
import com.studentmarks.management.exception.ResourceNotFoundException;
import com.studentmarks.management.repository.MarkRepository;
import com.studentmarks.management.service.MarkService;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class MarkServiceImpl implements MarkService {
    private final MarkRepository repository;
    public MarkServiceImpl(MarkRepository repository) { this.repository = repository; }

    @Override public StudentMarkDTO createMark(StudentMarkDTO dto) {
        StudentMark mark = toEntity(dto); mark.setStudentId(null);
        return toDto(repository.save(mark));
    }
    @Override @Transactional(readOnly = true) public List<StudentMarkDTO> getAllMarks() {
        return repository.findAll().stream().map(this::toDto).collect(Collectors.toList());
    }
    @Override @Transactional(readOnly = true) public StudentMarkDTO getMarkById(Integer id) {
        return toDto(findEntity(id));
    }
    @Override public StudentMarkDTO updateMark(Integer id, StudentMarkDTO dto) {
        StudentMark existing = findEntity(id);
        existing.setStudentName(dto.getStudentName().trim()); existing.setSubject(dto.getSubject().trim());
        existing.setMarks(dto.getMarks()); existing.setExamDate(dto.getExamDate());
        return toDto(repository.save(existing));
    }
    @Override public void deleteMark(Integer id) { repository.delete(findEntity(id)); }
    @Override @Transactional(readOnly = true) public List<StudentMarkDTO> getByThreshold(Integer minMarks) {
        return repository.findByMarksGreaterThanEqual(minMarks).stream().map(this::toDto).collect(Collectors.toList());
    }
    @Override @Transactional(readOnly = true) public List<StudentMarkDTO> getBySubject(String subject) {
        return repository.findBySubjectIgnoreCase(subject.trim()).stream().map(this::toDto).collect(Collectors.toList());
    }
    @Override @Transactional(readOnly = true) public List<StudentMarkDTO> getTopScorers(Integer limit) {
        return repository.findTopNByOrderByMarksDesc(PageRequest.of(0, limit)).stream().map(this::toDto).collect(Collectors.toList());
    }
    private StudentMark findEntity(Integer id) {
        return repository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Student mark record not found with ID: " + id));
    }
    private StudentMark toEntity(StudentMarkDTO dto) {
        StudentMark m = new StudentMark(); m.setStudentName(dto.getStudentName().trim()); m.setSubject(dto.getSubject().trim());
        m.setMarks(dto.getMarks()); m.setExamDate(dto.getExamDate()); return m;
    }
    private StudentMarkDTO toDto(StudentMark m) {
        return new StudentMarkDTO(m.getStudentId(), m.getStudentName(), m.getSubject(), m.getMarks(), m.getExamDate());
    }
}
