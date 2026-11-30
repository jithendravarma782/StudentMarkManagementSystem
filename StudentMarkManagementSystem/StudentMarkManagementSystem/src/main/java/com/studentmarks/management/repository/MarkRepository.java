package com.studentmarks.management.repository;

import com.studentmarks.management.entity.StudentMark;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface MarkRepository extends JpaRepository<StudentMark, Integer> {
    List<StudentMark> findByMarksGreaterThanEqual(Integer minMarks);
    List<StudentMark> findBySubjectIgnoreCase(String subject);
    @Query("select m from StudentMark m order by m.marks desc")
    List<StudentMark> findTopNByOrderByMarksDesc(Pageable pageable);
}
