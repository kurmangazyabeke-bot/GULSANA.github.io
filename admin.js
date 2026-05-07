document.addEventListener('DOMContentLoaded', () => {
    // Check Auth
    const userJson = localStorage.getItem('currentUser');
    if (!userJson) {
        window.location.href = 'auth.html';
        return;
    }
    const user = JSON.parse(userJson);
    
    // Auto-fix name if they haven't re-logged in
    if (user.name === 'Гүлсана Амангелдіқызы' || user.name === 'Гүлсана ') {
        user.name = 'Гүлсана';
        localStorage.setItem('currentUser', JSON.stringify(user));
    }

    if(user.role !== 'admin') {
        window.location.href = 'dashboard.html';
        return;
    }

    document.getElementById('admin-name').innerText = user.name;
    document.getElementById('admin-avatar').innerText = user.name.charAt(0).toUpperCase();

    // Init Users Table
    renderUsersTable();
    updateStats();

    // View Navigation Logic
    const navLinks = document.querySelectorAll('.sidebar-nav .nav-link');
    const views = document.querySelectorAll('.admin-view');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');

            const targetId = link.getAttribute('data-target');
            views.forEach(v => v.classList.remove('active-view'));
            document.getElementById(targetId).classList.add('active-view');
            
            document.getElementById('page-title').innerText = link.innerText;

            if(targetId === 'view-overview') {
                initCharts();
            }
        });
    });

    // Init Charts
    initCharts();
});

// User Management Logic
function renderUsersTable() {
    const tbody = document.getElementById('users-tbody');
    let users = JSON.parse(localStorage.getItem('users')) || [];
    
    // Filter out admin
    users = users.filter(u => u.role !== 'admin');

    tbody.innerHTML = users.map((u, index) => `
        <tr>
            <td>${u.name}</td>
            <td>${u.email}</td>
            <td><span class="badge-sm ${u.role === 'student' ? 'bg-blue' : 'bg-turquoise'}">${u.role === 'student' ? 'Оқушы' : 'Ата-ана'}</span></td>
            <td>${u.linkedEmail ? u.linkedEmail : '<span class="text-muted">-</span>'}</td>
            <td class="actions-td">
                <button class="icon-btn delete-btn" onclick="deleteUser(${index})"><i class="fa-solid fa-trash"></i></button>
            </td>
        </tr>
    `).join('');
}

function updateStats() {
    let users = JSON.parse(localStorage.getItem('users')) || [];
    const students = users.filter(u => u.role === 'student').length;
    const parents = users.filter(u => u.role === 'parent').length;
    
    const activities = JSON.parse(localStorage.getItem('activities')) || [];
    const tests = activities.filter(a => a.type === 'test');
    
    document.getElementById('stat-students').innerText = students;
    document.getElementById('stat-parents').innerText = parents;
    document.getElementById('stat-lessons').innerText = '5'; // Тәрбие сағатындағы 5 сабақ
    document.getElementById('stat-tests').innerText = tests.length;
    
    renderActivities();
    renderContent();
}

function renderActivities() {
    const activities = JSON.parse(localStorage.getItem('activities')) || [];
    
    // Render Analytics / Test Results
    const testResultsTbody = document.getElementById('analytics-tbody');
    if(testResultsTbody) {
        const tests = activities.filter(a => a.type === 'test');
        if(tests.length > 0) {
            testResultsTbody.innerHTML = tests.map(t => {
                const isGood = t.score === '3/3' || t.score.startsWith('3') || t.score.startsWith('4') || t.score.startsWith('5');
                return `
                <tr>
                    <td>${t.userName}</td>
                    <td>${t.title}</td>
                    <td><span class="${isGood ? 'text-green' : 'text-red'} font-bold">${t.score}</span></td>
                    <td>${t.dateString}</td>
                    <td><span class="badge-sm ${isGood ? 'bg-green' : 'bg-red'}">${isGood ? 'Өтті' : 'Сүрінді'}</span></td>
                </tr>
                `;
            }).join('');
        } else {
            testResultsTbody.innerHTML = '<tr><td colspan="5" style="text-align:center;">Әзірге тест тапсырған оқушылар жоқ</td></tr>';
        }
    }
}

function toggleParentLink() {
    const role = document.getElementById('add-role').value;
    const linkGroup = document.getElementById('parent-link-group');
    if(role === 'parent') {
        linkGroup.style.display = 'block';
    } else {
        linkGroup.style.display = 'none';
    }
}

document.getElementById('add-user-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('add-name').value;
    const email = document.getElementById('add-email').value;
    const role = document.getElementById('add-role').value;
    const password = document.getElementById('add-password').value;
    const linkedEmail = document.getElementById('add-link').value;

    let users = JSON.parse(localStorage.getItem('users')) || [];
    if(users.find(u => u.email === email)) {
        alert('Бұл email тіркелген!');
        return;
    }

    users.push({ name, email, role, password, linkedEmail: role === 'parent' ? linkedEmail : null });
    localStorage.setItem('users', JSON.stringify(users));

    closeModal('userModal');
    document.getElementById('add-user-form').reset();
    renderUsersTable();
    updateStats();
});

function deleteUser(index) {
    if(confirm('Пайдаланушыны өшіруге сенімдісіз бе?')) {
        let users = JSON.parse(localStorage.getItem('users')) || [];
        const adminUsers = users.filter(u => u.role === 'admin');
        const nonAdmin = users.filter(u => u.role !== 'admin');
        
        nonAdmin.splice(index, 1);
        localStorage.setItem('users', JSON.stringify([...adminUsers, ...nonAdmin]));
        renderUsersTable();
        updateStats();
    }
}

// Content Tabs Logic
function switchContentTab(type) {
    document.querySelectorAll('.content-tabs .tab-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    const title = document.getElementById('content-area-title');
    if(type === 'lessons') title.innerText = 'Сабақтар тізімі';
    if(type === 'tests') title.innerText = 'Тесттер тізімі';
    if(type === 'photos') title.innerText = 'Фотосуреттер тізімі';
    
    // Simply rerender for demonstration based on type
    renderContent(type);
}

function renderContent(type = 'lessons') {
    const tbody = document.getElementById('content-tbody');
    if(!tbody) return;
    
    if(type === 'lessons') {
        const defaultLessons = [
            { title: "«7-мамыр — Отан қорғаушылар күні»", category: "Тәрбие сағаты", type: "Видеосабақ", views: "0" },
            { title: "«Патриоттық тәрбие»", category: "Тәрбие сағаты", type: "Видеосабақ", views: "0" },
            { title: "«Отан — менің мақтанышым»", category: "Тәрбие сағаты", type: "Видеосабақ", views: "0" },
            { title: "«Бала-ортақ жауапкершілік»", category: "Ата-аналар жиналысы", type: "Материал", views: "0" },
            { title: "«Менің тату отбасым»", category: "Ата-аналар жиналысы", type: "Видеосабақ", views: "0" }
        ];
        
        tbody.innerHTML = defaultLessons.map(l => `
            <tr>
                <td>${l.title}</td>
                <td><span class="badge-sm bg-blue">${l.category}</span></td>
                <td>${l.type}</td>
                <td>-</td>
                <td class="actions-td">
                    <button class="icon-btn edit-btn"><i class="fa-solid fa-pen"></i></button>
                    <button class="icon-btn delete-btn"><i class="fa-solid fa-trash"></i></button>
                </td>
            </tr>
        `).join('');
    } else {
        tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;">Бұл бөлімде әзірге материалдар жоқ</td></tr>`;
    }
}

// Modals
function openModal(id) {
    const modal = document.getElementById(id);
    modal.classList.add('active');
}

function closeModal(id) {
    const modal = document.getElementById(id);
    modal.classList.remove('active');
}

function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}

// Charts Configuration
let chartsInitialized = false;

function initCharts() {
    if(chartsInitialized) return;
    
    const actCtx = document.getElementById('activityChart');
    const scoreCtx = document.getElementById('scoresChart');
    
    if(actCtx && scoreCtx) {
        // Calculate real data from localStorage
        const activities = JSON.parse(localStorage.getItem('activities')) || [];
        
        // 1. Calculate Test Scores
        let goodScore = 0, averageScore = 0, badScore = 0;
        const tests = activities.filter(a => a.type === 'test');
        
        tests.forEach(t => {
            if(t.score === '3/3' || t.score === '5/5') goodScore++;
            else if(t.score === '2/3' || t.score === '4/5') averageScore++;
            else badScore++;
        });

        // 2. Calculate Activity by Day of week (last 7 days based on current day)
        // Since we don't have full real dates often, we will count activities per day based on their dateString.
        // A simple approach for real monitoring:
        const daysCount = {0:0, 1:0, 2:0, 3:0, 4:0, 5:0, 6:0}; // 0 = Sunday, 1 = Monday
        activities.forEach(a => {
            if(a.timestamp) {
                const date = new Date(a.timestamp);
                const day = date.getDay();
                // We count any activity as '1'
                daysCount[day]++;
            }
        });
        
        // Map to display order (Mon to Sun)
        const activityData = [
            daysCount[1], daysCount[2], daysCount[3], daysCount[4], 
            daysCount[5], daysCount[6], daysCount[0]
        ];

        new Chart(actCtx, {
            type: 'line',
            data: {
                labels: ['Дүйсенбі', 'Сейсенбі', 'Сәрсенбі', 'Бейсенбі', 'Жұма', 'Сенбі', 'Жексенбі'],
                datasets: [{
                    label: 'Белсенділіктер саны',
                    data: activityData,
                    borderColor: '#2196f3',
                    backgroundColor: 'rgba(33, 150, 243, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: { responsive: true, maintainAspectRatio: false }
        });

        new Chart(scoreCtx, {
            type: 'doughnut',
            data: {
                labels: ['Өте жақсы', 'Орташа', 'Төмен'],
                datasets: [{
                    data: [goodScore, averageScore, badScore],
                    backgroundColor: ['#81c784', '#2196f3', '#f44336'],
                    borderWidth: 0
                }]
            },
            options: { responsive: true, maintainAspectRatio: false, cutout: '70%' }
        });

        chartsInitialized = true;
    }
}
