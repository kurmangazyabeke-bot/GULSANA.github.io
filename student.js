document.addEventListener('DOMContentLoaded', () => {
    // Check Auth
    const userJson = localStorage.getItem('currentUser');
    if (!userJson) {
        window.location.href = 'auth.html';
        return;
    }
    const user = JSON.parse(userJson);
    if(user.role !== 'student') {
        window.location.href = 'dashboard.html';
        return;
    }

    // Set Personal Info
    document.getElementById('student-name').innerText = user.name;
    document.getElementById('welcome-name').innerText = user.name.split(' ')[0]; // First name
    document.getElementById('student-avatar').innerText = user.name.charAt(0).toUpperCase();

    // View Navigation Logic
    const navLinks = document.querySelectorAll('.sidebar-nav .nav-link');
    const views = document.querySelectorAll('.student-view');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');

            const targetId = link.getAttribute('data-target');
            views.forEach(v => v.classList.remove('active-view'));
            document.getElementById(targetId).classList.add('active-view');
            
            document.getElementById('page-title').innerText = link.innerText;
        });
    });

    // Content Tabs inside 'My Lessons' view
    const lessonTabs = document.querySelectorAll('#view-lessons .tab-btn');
    lessonTabs.forEach(btn => {
        btn.addEventListener('click', () => {
            lessonTabs.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            // Logic to filter the lesson cards would go here
        });
    });
});

function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}
