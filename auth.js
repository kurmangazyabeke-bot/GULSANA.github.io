// Toggle Tabs
const tabLogin = document.getElementById('tab-login');
const tabRegister = document.getElementById('tab-register');
const formLogin = document.getElementById('login-form');
const formRegister = document.getElementById('register-form');

tabLogin.addEventListener('click', () => {
    tabRegister.classList.remove('active');
    tabLogin.classList.add('active');
    formRegister.classList.remove('active-form');
    formLogin.classList.add('active-form');
});

tabRegister.addEventListener('click', () => {
    tabLogin.classList.remove('active');
    tabRegister.classList.add('active');
    formLogin.classList.remove('active-form');
    formRegister.classList.add('active-form');
});

// Select Role color hack
document.getElementById('reg-role').addEventListener('change', function () {
    this.style.color = 'var(--text-main)';
});

// Sanitize existing users in localStorage (Migration for name change)
let existingUsers = JSON.parse(localStorage.getItem('users'));
if (existingUsers) {
    let changed = false;
    existingUsers.forEach(u => {
        if (u.name === 'Гүлсана Амангелдіқызы' || u.name === 'Гүлсана ') {
            u.name = 'Гүлсана';
            changed = true;
        }
    });
    if (changed) {
        localStorage.setItem('users', JSON.stringify(existingUsers));
        // Also update currentUser if active
        let curr = JSON.parse(localStorage.getItem('currentUser'));
        if (curr && (curr.name === 'Гүлсана Амангелдіқызы' || curr.name === 'Гүлсана ')) {
            curr.name = 'Гүлсана';
            localStorage.setItem('currentUser', JSON.stringify(curr));
        }
    }
}

// Init Default Admin Account if not exists
if (!localStorage.getItem('users')) {
    const defaultAdmin = {
        name: 'Гүлсана',
        email: 'admin',
        password: 'admin',
        role: 'admin'
    };
    localStorage.setItem('users', JSON.stringify([defaultAdmin]));
}

// Handle Registration
formRegister.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('reg-name').value;
    const email = document.getElementById('reg-email').value;
    const role = document.getElementById('reg-role').value;
    const password = document.getElementById('reg-password').value;
    const errorMsg = document.getElementById('reg-error');
    const successMsg = document.getElementById('reg-success');

    errorMsg.style.display = 'none';
    successMsg.style.display = 'none';

    if (!role) {
        errorMsg.innerText = "Рөлді таңдаңыз!";
        errorMsg.style.display = 'block';
        return;
    }

    let users = JSON.parse(localStorage.getItem('users')) || [];

    // Check if email exists
    if (users.find(u => u.email === email)) {
        errorMsg.innerText = "Бұл email тіркелген!";
        errorMsg.style.display = 'block';
        return;
    }

    // Save user
    const newUser = { name, email, password, role };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    successMsg.innerText = "Сәтті тіркелдіңіз! Енді жүйеге кіріңіз.";
    successMsg.style.display = 'block';
    formRegister.reset();

    setTimeout(() => {
        tabLogin.click();
        document.getElementById('login-email').value = email;
    }, 2000);
});

// Handle Login
formLogin.addEventListener('submit', (e) => {
    e.preventDefault();

    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    const errorMsg = document.getElementById('login-error');

    errorMsg.style.display = 'none';

    let users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        // Save session
        localStorage.setItem('currentUser', JSON.stringify(user));
        // Redirect to dashboard
        if (user.role === 'admin') {
            window.location.href = 'admin.html';
        } else if (user.role === 'student') {
            window.location.href = 'student.html';
        } else {
            window.location.href = 'parent.html';
        }
    } else {
        errorMsg.innerText = "Email немесе құпия сөз қате!";
        errorMsg.style.display = 'block';
    }
});

// Pre-select tab based on URL param if any
const urlParams = new URLSearchParams(window.location.search);
const action = urlParams.get('action');
const roleParam = urlParams.get('role');

if (action === 'register') {
    tabRegister.click();
}

if (roleParam && document.getElementById('reg-role')) {
    // try to match role to select option
    let val = '';
    if (roleParam.includes('Мұғалім')) val = 'admin';
    else if (roleParam.includes('Оқушы')) val = 'student';
    else if (roleParam.includes('Ата-ана')) val = 'parent';

    if (val) {
        document.getElementById('reg-role').value = val;
        document.getElementById('reg-role').style.color = 'var(--text-main)';
        tabRegister.click();
    }
}
