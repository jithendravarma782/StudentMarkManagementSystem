# Lab Testing Checklist

- [ ] Application starts without errors and dashboard opens at `http://localhost:8080`.
- [ ] Add valid record → HTTP 201; row appears in dashboard and MySQL `StudentMarks` table.
- [ ] GET all → HTTP 200 and JSON array.
- [ ] GET existing ID → HTTP 200; GET unknown ID → HTTP 404.
- [ ] Update existing ID → HTTP 200 and changed values persist.
- [ ] Delete existing ID → HTTP 204 with empty response body.
- [ ] Marks below 0 or above 100 → HTTP 400.
- [ ] Blank student name or subject → HTTP 400.
- [ ] Threshold report, subject report and top-N report return expected rows.
- [ ] Browser developer console has no errors during normal add/edit/delete/report flows.

For evidence screenshots, capture your own running application and MySQL output after starting it in your lab environment. Do not use mock screenshots as proof of execution.
