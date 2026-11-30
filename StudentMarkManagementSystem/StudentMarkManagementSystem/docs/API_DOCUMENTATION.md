# REST API Documentation
Base URL: `http://localhost:8080/api/v1/marks`

All request and response bodies use JSON. Dates use ISO format `YYYY-MM-DD`.

| Operation | Method | Endpoint | Input | Success |
|---|---|---|---|---|
| Add marks | POST | `/api/v1/marks` | StudentMarkDTO JSON | 201 Created |
| List marks | GET | `/api/v1/marks` | — | 200 OK |
| Get one | GET | `/api/v1/marks/{studentId}` | Path ID | 200 OK |
| Update | PUT | `/api/v1/marks/{studentId}` | Path ID + DTO | 200 OK |
| Delete | DELETE | `/api/v1/marks/{studentId}` | Path ID | 204 No Content |
| Threshold report | GET | `/api/v1/marks/reports/threshold?minMarks=60` | minMarks 0–100 | 200 OK |
| Subject report | GET | `/api/v1/marks/reports/subject?subject=Mathematics` | subject | 200 OK |
| Top scorers | GET | `/api/v1/marks/reports/top?limit=5` | limit 1–100 (default 5) | 200 OK |

## JSON example
```json
{
  "studentName": "Rahul Sharma",
  "subject": "Mathematics",
  "marks": 92,
  "examDate": "2026-11-10"
}
```

The server generates `studentId`; do not send it when creating a record. `studentName`, `subject`, `marks`, and `examDate` are required. Marks must be an integer between 0 and 100. A missing ID returns 404. Invalid input returns 400 with a JSON error message. DELETE returns an empty response body, so clients should check `response.ok` and not parse JSON for that request.
