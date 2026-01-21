document.addEventListener('DOMContentLoaded', function() {
    const passwordPrompt = document.getElementById('passwordPrompt');
    const dataSection = document.getElementById('dataSection');
    const passwordInput = document.getElementById('passwordInput');
    const submitPassword = document.getElementById('submitPassword');
    const logoutBtn = document.getElementById('logoutBtn');

    // Check if already authenticated
    if (localStorage.getItem('authenticated') === 'true') {
        passwordPrompt.classList.add('hidden');
        dataSection.classList.remove('hidden');
        loadWorkers();
    }

    submitPassword.addEventListener('click', () => {
        if (passwordInput.value === '0811') {
            localStorage.setItem('authenticated', 'true');
            passwordPrompt.classList.add('hidden');
            dataSection.classList.remove('hidden');
            loadWorkers();
        } else {
            alert('❌ Incorrect password. Access denied.');
        }
    });

    // Logout
    logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('authenticated');
        dataSection.classList.add('hidden');
        passwordPrompt.classList.remove('hidden');
        passwordInput.value = '';
    });

    function loadWorkers() {
        const workers = JSON.parse(localStorage.getItem('workers')) || [];
        const tableBody = document.getElementById('tableBody');
        tableBody.innerHTML = '';

        workers.forEach((worker, index) => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${worker.name}</td>
                <td>${worker.attendanceType}</td>
                <td>${worker.dutyType}</td>
                <td>${worker.entryTime}</td>
                <td>${worker.exitTime}</td>
                <td>${worker.breakTime}</td>
                <td>${worker.totalHours}</td>
                <td>${worker.date}</td>
                <td><button class="delete-btn" data-index="${index}">🗑️ Delete</button></td>
            `;
            row.style.animationDelay = `${index * 0.1}s`;
            row.classList.add('slide-in-row');
            tableBody.appendChild(row);
        });

        document.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const index = this.getAttribute('data-index');
                const password = prompt('Enter password to delete:');
                if (password === '12345') {
                    if (confirm('Are you sure you want to delete this record? This action cannot be undone.')) {
                        deleteWorker(index);
                    }
                } else {
                    alert('❌ Incorrect password. Deletion canceled.');
                }
            });
        });
    }

    function deleteWorker(index) {
        let workers = JSON.parse(localStorage.getItem('workers')) || [];
        workers.splice(index, 1);
        localStorage.setItem('workers', JSON.stringify(workers));
        loadWorkers();
        alert('✅ Attendance record deleted.');
    }
});