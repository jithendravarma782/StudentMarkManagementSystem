const API = '/api/v1/marks';
const $ = (id) => document.getElementById(id);
let visibleRecords = [];

async function request(url, options = {}) {
  const config = { ...options, headers: { 'Content-Type': 'application/json', ...(options.headers || {}) } };
  const response = await fetch(url, config);
  if (response.status === 204) {
    if (!response.ok) throw new Error('Request failed with status ' + response.status);
    return null;
  }
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const details = data.errors ? Object.values(data.errors).join(', ') : (data.message || `Request failed (${response.status})`);
    throw new Error(details);
  }
  return data;
}
function showAlert(message, type = 'success') {
  $('alertArea').innerHTML = `<div class="alert alert-${type} alert-dismissible fade show" role="alert">${escapeHtml(message)}<button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close" onclick="this.parentElement.remove()"></button></div>`;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
function resultBadge(marks) {
  if (marks >= 75) return '<span class="badge badge-distinction">Distinction</span>';
  if (marks >= 35) return '<span class="badge badge-pass">Pass</span>';
  return '<span class="badge badge-fail">Fail</span>';
}
function updateStats(records) {
  const total = records.length;
  $('totalCount').textContent = total;
  $('averageMarks').textContent = total ? (records.reduce((s, r) => s + r.marks, 0) / total).toFixed(1) : '0';
  $('passCount').textContent = records.filter(r => r.marks >= 35).length;
  $('distinctionCount').textContent = records.filter(r => r.marks >= 75).length;
}
function renderTable(records) {
  visibleRecords = records;
  updateStats(records);
  if (!records.length) {
    $('marksTableBody').innerHTML = '<tr><td colspan="7" class="text-center text-secondary py-4">No student mark records found.</td></tr>';
    $('tableFooter').textContent = '0 records displayed'; return;
  }
  $('marksTableBody').innerHTML = records.map(r => `<tr>
    <td class="text-secondary">${r.studentId}</td><td class="fw-semibold">${escapeHtml(r.studentName)}</td><td>${escapeHtml(r.subject)}</td>
    <td class="fw-bold">${r.marks}/100</td><td>${escapeHtml(r.examDate)}</td><td>${resultBadge(r.marks)}</td>
    <td><div class="d-flex gap-1"><button class="btn btn-sm btn-outline-primary action-btn" data-action="edit" data-id="${r.studentId}">Edit</button><button class="btn btn-sm btn-outline-danger action-btn" data-action="delete" data-id="${r.studentId}">Delete</button></div></td></tr>`).join('');
  $('tableFooter').textContent = `${records.length} record(s) displayed`;
}
async function loadAll() {
  try { const data = await request(API); renderTable(data); $('resultLabel').textContent = 'Showing all student records'; }
  catch (e) { renderTable([]); showAlert(e.message, 'danger'); }
}
function resetForm() { $('markForm').reset(); $('studentId').value = ''; $('formTitle').textContent = 'Add Student Marks'; $('saveButton').textContent = 'Save Record'; }
function readForm() {
  return { studentName: $('studentName').value.trim(), subject: $('subject').value.trim(), marks: Number($('marks').value), examDate: $('examDate').value };
}
function validateForm(data) {
  if (!data.studentName || !data.subject || !data.examDate || $('marks').value === '') return 'Please complete all fields.';
  if (!Number.isInteger(data.marks) || data.marks < 0 || data.marks > 100) return 'Marks must be a whole number from 0 to 100.';
  return '';
}
$('markForm').addEventListener('submit', async (event) => {
  event.preventDefault(); const data = readForm(); const error = validateForm(data);
  if (error) { showAlert(error, 'warning'); return; }
  const id = $('studentId').value; const editing = Boolean(id);
  try {
    await request(editing ? `${API}/${id}` : API, { method: editing ? 'PUT' : 'POST', body: JSON.stringify(data) });
    resetForm(); await loadAll(); showAlert(editing ? 'Student marks updated successfully.' : 'Student marks added successfully.');
  } catch (e) { showAlert(e.message, 'danger'); }
});
$('resetButton').addEventListener('click', resetForm);
$('showAllButton').addEventListener('click', loadAll);
$('thresholdButton').addEventListener('click', async () => {
  const value = $('minMarks').value;
  if (value === '' || Number(value) < 0 || Number(value) > 100) { showAlert('Enter minimum marks between 0 and 100.', 'warning'); return; }
  try { const data = await request(`${API}/reports/threshold?${new URLSearchParams({ minMarks: value })}`); renderTable(data); $('resultLabel').textContent = `Report: marks greater than or equal to ${value}`; }
  catch (e) { showAlert(e.message, 'danger'); }
});
$('subjectButton').addEventListener('click', async () => {
  const value = $('subjectFilter').value.trim(); if (!value) { showAlert('Enter a subject to search.', 'warning'); return; }
  try { const data = await request(`${API}/reports/subject?${new URLSearchParams({ subject: value })}`); renderTable(data); $('resultLabel').textContent = `Subject report: ${value}`; }
  catch (e) { showAlert(e.message, 'danger'); }
});
$('topButton').addEventListener('click', async () => {
  const value = Number($('topLimit').value); if (!Number.isInteger(value) || value < 1 || value > 100) { showAlert('Top scorer limit must be from 1 to 100.', 'warning'); return; }
  try { const data = await request(`${API}/reports/top?${new URLSearchParams({ limit: value })}`); renderTable(data); $('resultLabel').textContent = `Top ${value} scorer(s), highest marks first`; }
  catch (e) { showAlert(e.message, 'danger'); }
});
$('marksTableBody').addEventListener('click', async (event) => {
  const button = event.target.closest('button[data-action]'); if (!button) return;
  const id = button.dataset.id;
  if (button.dataset.action === 'edit') {
    try { const r = await request(`${API}/${id}`); $('studentId').value = r.studentId; $('studentName').value = r.studentName; $('subject').value = r.subject; $('marks').value = r.marks; $('examDate').value = r.examDate; $('formTitle').textContent = `Edit Student #${id}`; $('saveButton').textContent = 'Update Record'; $('studentName').focus(); }
    catch (e) { showAlert(e.message, 'danger'); }
  } else if (button.dataset.action === 'delete') {
    const record = visibleRecords.find(r => String(r.studentId) === String(id));
    if (!window.confirm(`Delete marks for ${record?.studentName || 'this student'} (ID ${id})? This cannot be undone.`)) return;
    try { await request(`${API}/${id}`, { method: 'DELETE' }); if ($('studentId').value === id) resetForm(); await loadAll(); showAlert('Student mark record deleted.'); }
    catch (e) { showAlert(e.message, 'danger'); }
  }
});
loadAll();
