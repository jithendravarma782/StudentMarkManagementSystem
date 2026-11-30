CREATE DATABASE IF NOT EXISTS student_mark_db;
USE student_mark_db;

CREATE TABLE IF NOT EXISTS StudentMarks (
    StudentID INT PRIMARY KEY AUTO_INCREMENT,
    StudentName VARCHAR(100) NOT NULL,
    Subject VARCHAR(50) NOT NULL,
    Marks INT NOT NULL CHECK (Marks BETWEEN 0 AND 100),
    ExamDate DATE NOT NULL
);

-- Optional sample records for first-time demonstration. Run only if you want sample data.
INSERT INTO StudentMarks (StudentName, Subject, Marks, ExamDate) VALUES
('Rahul Sharma', 'Mathematics', 92, '2026-11-10'),
('Priya Shetty', 'Java Programming', 86, '2026-11-11'),
('Arjun Kumar', 'Database Management', 74, '2026-11-12'),
('Sneha Rao', 'Mathematics', 68, '2026-11-10'),
('Kiran Hegde', 'Java Programming', 31, '2026-11-11');
