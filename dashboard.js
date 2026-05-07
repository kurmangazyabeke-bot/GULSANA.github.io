document.addEventListener('DOMContentLoaded', () => {
    const userJson = localStorage.getItem('currentUser');
    if (!userJson) {
        // Not logged in
        window.location.href = 'auth.html';
        return;
    }

    const user = JSON.parse(userJson);
    
    // Set Profile Info
    document.getElementById('dash-name').innerText = user.name;
    document.getElementById('dash-avatar').innerText = user.name.charAt(0).toUpperCase();
    
    const roleBadge = document.getElementById('dash-role-badge');
    const contentArea = document.getElementById('dash-content');
    const sidebarNav = document.getElementById('sidebar-nav');
    
    // Define Roles config
    const rolesConfig = {
        admin: {
            title: 'Мұғалім (Админ)',
            color: 'var(--color-purple)',
            nav: [
                { icon: 'fa-chart-pie', text: 'Жалпы шолу', active: true },
                { icon: 'fa-users', text: 'Оқушылар' },
                { icon: 'fa-book', text: 'Сабақтарды басқару' },
                { icon: 'fa-chart-simple', text: 'Үлгерім' }
            ],
            template: 'tpl-admin'
        },
        student: {
            title: 'Оқушы',
            color: 'var(--color-blue)',
            nav: [
                { icon: 'fa-user-graduate', text: 'Менің кабинетім', active: true },
                { icon: 'fa-list-check', text: 'Тапсырмалар' },
                { icon: 'fa-star', text: 'Бағалар' },
                { icon: 'fa-bookmark', text: 'Сақталғандар' }
            ],
            template: 'tpl-student'
        },
        parent: {
            title: 'Ата-ана',
            color: 'var(--color-green)',
            nav: [
                { icon: 'fa-house-user', text: 'Жалпы ақпарат', active: true },
                { icon: 'fa-chart-line', text: 'Үлгерім мониторингі' },
                { icon: 'fa-envelope', text: 'Мұғаліммен байланыс' }
            ],
            template: 'tpl-parent'
        }
    };

    const config = rolesConfig[user.role] || rolesConfig.student;

    // Apply config
    roleBadge.innerText = config.title;
    roleBadge.style.color = config.color;
    roleBadge.style.backgroundColor = config.color.replace(')', ', 0.1)').replace('var(', '').replace(')', ''); // simple hack for bg color if standard css var format

    // Build Nav
    sidebarNav.innerHTML = config.nav.map(link => `
        <a href="#" class="nav-link ${link.active ? 'active' : ''}">
            <i class="fa-solid ${link.icon}"></i> ${link.text}
        </a>
    `).join('');

    // Inject Content Template
    const template = document.getElementById(config.template);
    if(template) {
        contentArea.appendChild(template.content.cloneNode(true));
    }

    // Populate dynamic user data in template
    if(user.role === 'student') {
        const nameEl = document.querySelector('.student-name');
        if(nameEl) nameEl.innerText = user.name;
    } else if (user.role === 'parent') {
        const nameEl = document.querySelector('.parent-name');
        if(nameEl) nameEl.innerText = user.name;
    }

    // Mobile Sidebar Toggle
    const mobileToggle = document.querySelector('.mobile-toggle');
    const sidebar = document.querySelector('.sidebar');
    if(mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            sidebar.classList.toggle('open');
        });
    }
});

function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}
