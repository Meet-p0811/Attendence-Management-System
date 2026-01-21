// Start live clock
document.addEventListener('DOMContentLoaded', () => {
    updateClock();
    setInterval(updateClock, 1000);

    // Hide break time for sick leave/holiday
    document.getElementById('attendanceType').addEventListener('change', function() {
        const breakGroup = document.getElementById('breakGroup');
        if (this.value === 'sickleave' || this.value === 'holiday') {
            breakGroup.classList.add('hidden');
            document.getElementById('breakTime').required = false;
        } else {
            breakGroup.classList.remove('hidden');
            document.getElementById('breakTime').required = true;
        }
    });
});

// Live Clock Function
function updateClock() {
    const now = new Date();
    const timeString = now.toLocaleTimeString();
    const dateString = now.toLocaleDateString();
    document.getElementById('liveClock').textContent = `🕒 ${dateString} ${timeString}`;
}

// Submit Attendance
document.getElementById('attendanceForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const submitBtn = document.getElementById('submitBtn');
    submitBtn.innerHTML = '⏳ Submitting...';
    submitBtn.disabled = true;

    setTimeout(() => {
        const name = document.getElementById('employeeName').value;
        const dutyType = document.getElementById('dutyType').value;
        const attendanceType = document.getElementById('attendanceType').value;
        const breakTime = attendanceType === 'sickleave' || attendanceType === 'holiday' ? 0 : parseFloat(document.getElementById('breakTime').value);
        const entryDateTime = new Date();
        const entryTime = entryDateTime.toLocaleTimeString();

        let hoursWorked = 0;
        if (attendanceType === 'halfday') hoursWorked = 4;
        else if (attendanceType === 'fulltime') hoursWorked = 8;
        else if (attendanceType === 'overtime') hoursWorked = 12;

        let exitTime = 'N/A';
        if (hoursWorked > 0) {
            const exitDateTime = new Date(entryDateTime.getTime() + hoursWorked * 60 * 60 * 1000);
            exitTime = exitDateTime.toLocaleTimeString();
        }

        const totalHours = Math.max(0, hoursWorked - breakTime).toFixed(2);

        const attendanceData = {
            name,
            dutyType,
            attendanceType,
            entryTime,
            exitTime,
            breakTime,
            totalHours,
            date: new Date().toLocaleDateString()
        };

        let workers = JSON.parse(localStorage.getItem('workers')) || [];
        workers.push(attendanceData);
        localStorage.setItem('workers', JSON.stringify(workers));

        document.getElementById('attendanceForm').classList.add('hidden');
        document.getElementById('successMessage').classList.remove('hidden');
        setTimeout(() => {
            document.getElementById('successMessage').classList.add('hidden');
            document.getElementById('attendanceForm').classList.remove('hidden');
            document.getElementById('attendanceForm').reset();
            resetBtn();
        }, 3000);
    }, 1000);

    function resetBtn() {
        submitBtn.innerHTML = '✅ Submit Attendance';
        submitBtn.disabled = false;
    }
});

document.getElementById('viewBtn').addEventListener('click', () => window.location.href = 'view.html');