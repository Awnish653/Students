// Mock Database
let students = JSON.parse(localStorage.getItem('students')) || [];
let attendance = JSON.parse(localStorage.getItem('attendance')) || [];

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    loadStudentsList();
    initFingerprintCanvas();
    initAttendanceCanvas();
});

// Tab Switching
function showTab(tabName) {
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    document.getElementById(tabName).