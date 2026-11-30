WITH AllGrades AS (
    SELECT 'A' AS Grade
    UNION ALL SELECT 'B'
    UNION ALL SELECT 'C'
    UNION ALL SELECT 'D'
    UNION ALL SELECT 'E'
    UNION ALL SELECT 'F'
)
SELECT
    ag.Grade,
    s.FirstName,
    s.LastName
FROM AllGrades ag
LEFT JOIN Grades g
    ON ag.Grade = g.Grade
LEFT JOIN Enrollments e
    ON g.EnrollmentID = e.EnrollmentID
LEFT JOIN Students s
    ON e.StudentID = s.StudentID;