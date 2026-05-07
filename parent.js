document.addEventListener('DOMContentLoaded', () => {
    // Check Auth
    const userJson = localStorage.getItem('currentUser');
    if (!userJson) {
        window.location.href = 'auth.html';
        return;
    }
    const user = JSON.parse(userJson);
    if(user.role !== 'parent') {
        window.location.href = 'dashboard.html';
        return;
    }

    // Set Personal Info
    document.getElementById('parent-name').innerText = user.name;
    document.getElementById('parent-avatar').innerText = user.name.charAt(0).toUpperCase();

    // View Navigation Logic
    const navLinks = document.querySelectorAll('.sidebar-nav .nav-link');
    const views = document.querySelectorAll('.parent-view');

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

    // Close dropdown on outside click
    window.addEventListener('click', (e) => {
        const notifBtn = document.querySelector('.notification-btn');
        const notifDropdown = document.getElementById('notif-dropdown');
        if(!notifBtn.contains(e.target)) {
            notifDropdown.classList.remove('show');
        }
    });

    initCharts();
    renderChildActivity(user);
});

function renderChildActivity(parentUser) {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const activities = JSON.parse(localStorage.getItem('activities')) || [];
    
    // Find child linked to this parent. The user object should have a linkedEmail property if properly linked.
    let childEmail = parentUser.linkedEmail;
    
    // If not found, fall back to checking users list
    if(!childEmail) {
        const foundParent = users.find(u => u.email === parentUser.email);
        if(foundParent) childEmail = foundParent.linkedEmail;
    }

    if(childEmail) {
        const childActivities = activities.filter(a => a.userEmail === childEmail);
        
        // Render Timeline
        const timeline = document.querySelector('.timeline');
        if(timeline && childActivities.length > 0) {
            timeline.innerHTML = childActivities.slice(0, 5).map(a => {
                let iconClass = 'bg-blue';
                if(a.type === 'test') iconClass = 'bg-green';
                if(a.type === 'assignment') iconClass = 'bg-purple';
                
                return `
                <li>
                    <div class="t-dot ${iconClass}"></div>
                    <div class="t-content">
                        <h4>${a.details}</h4>
                        <p>${a.title} ${a.score ? '(' + a.score + ')' : ''}</p>
                        <span class="t-time">${a.dateString}</span>
                    </div>
                </li>
                `;
            }).join('');
        }
    }
}

// Notifications Toggle
function toggleNotifications() {
    const dropdown = document.getElementById('notif-dropdown');
    dropdown.classList.toggle('show');
    
    // Clear badge visually on open
    if(dropdown.classList.contains('show')) {
        document.getElementById('notif-badge').style.display = 'none';
    }
}

// Chart Configuration
let chartInit = false;
function initCharts() {
    if(chartInit) return;
    
    const ctx = document.getElementById('childActivityChart');
    if(ctx) {
        // Calculate real data
        const parentUser = JSON.parse(localStorage.getItem('currentUser'));
        const users = JSON.parse(localStorage.getItem('users')) || [];
        const activities = JSON.parse(localStorage.getItem('activities')) || [];
        
        let childEmail = parentUser.linkedEmail;
        if(!childEmail) {
            const foundParent = users.find(u => u.email === parentUser.email);
            if(foundParent) childEmail = foundParent.linkedEmail;
        }

        const daysCount = {0:0, 1:0, 2:0, 3:0, 4:0, 5:0, 6:0};
        
        if(childEmail) {
            const childActivities = activities.filter(a => a.userEmail === childEmail);
            childActivities.forEach(a => {
                if(a.timestamp) {
                    const date = new Date(a.timestamp);
                    daysCount[date.getDay()]++;
                }
            });
        }
        
        const activityData = [
            daysCount[1], daysCount[2], daysCount[3], daysCount[4], 
            daysCount[5], daysCount[6]
        ];

        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Дүйсенбі', 'Сейсенбі', 'Сәрсенбі', 'Бейсенбі', 'Жұма', 'Сенбі'],
                datasets: [{
                    label: 'Сабақтағы белсенділігі (әрекет саны)',
                    data: activityData,
                    backgroundColor: 'rgba(76, 175, 80, 0.7)',
                    borderColor: '#4caf50',
                    borderWidth: 1,
                    borderRadius: 5
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: { stepSize: 1 },
                        grid: { color: 'rgba(0,0,0,0.05)' }
                    },
                    x: {
                        grid: { display: false }
                    }
                }
            }
        });
        chartInit = true;
    }
}

// Mock Chat Send
function sendMessage() {
    const input = document.getElementById('chat-input');
    const text = input.value.trim();
    if(!text) return;

    const chatMessages = document.querySelector('.chat-messages');
    
    const msgDiv = document.createElement('div');
    msgDiv.className = 'message sent';
    msgDiv.innerHTML = `
        <div class="msg-content">${text}</div>
        <span class="msg-time">Дәл қазір</span>
    `;
    
    chatMessages.appendChild(msgDiv);
    input.value = '';
    
    // Scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;

    // Simulate auto reply
    setTimeout(() => {
        const replyDiv = document.createElement('div');
        replyDiv.className = 'message received';
        replyDiv.innerHTML = `
            <div class="msg-content">Жақсы, хабарламаңызды алдым. Рақмет!</div>
            <span class="msg-time">Дәл қазір</span>
        `;
        chatMessages.appendChild(replyDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 2000);
}

// Enter key for chat
document.getElementById('chat-input')?.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}
