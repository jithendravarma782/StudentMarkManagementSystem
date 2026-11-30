package com.studentmarks.management.service;

import com.studentmarks.management.dto.StudentMarkDTO;
import java.util.List;

public interface MarkService {
    StudentMarkDTO createMark(StudentMarkDTO dto);
    List<StudentMarkDTO> getAllMarks();
    StudentMarkDTO getMarkById(Integer id);
    StudentMarkDTO updateMark(Integer id, StudentMarkDTO dto);
    void deleteMark(Integer id);
    List<StudentMarkDTO> getByThreshold(Integer minMarks);
    List<StudentMarkDTO> getBySubject(String subject);
    List<StudentMarkDTO> getTopScorers(Integer limit);
}
