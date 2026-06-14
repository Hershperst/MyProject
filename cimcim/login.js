const validCredentials = {
    username: 'admin',
    password: '1234'
};

document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const errorMessage = document.getElementById('errorMessage');

    if (username === validCredentials.username && password === validCredentials.password) {
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('username', username);
        window.location.href = 'main.html';
    } else {
        errorMessage.textContent = '아이디 또는 비밀번호가 올바르지 않습니다.';
        errorMessage.style.display = 'block';
        document.getElementById('password').value = '';

        setTimeout(() => {
            errorMessage.style.display = 'none';
        }, 3000);
    }
});
