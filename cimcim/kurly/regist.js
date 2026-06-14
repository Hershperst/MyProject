// 회원가입 폼 검증
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('registForm');
    const submitBtn = document.getElementById('submitBtn');

    submitBtn.addEventListener('click', function(e) {
        e.preventDefault();

        const userId = document.getElementById('userId').value.trim();
        const password = document.getElementById('password').value.trim();
        const passwordConfirm = document.getElementById('passwordConfirm').value.trim();
        const userName = document.getElementById('userName').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const address = document.getElementById('address').value.trim();
        const agree1 = document.getElementById('agree1').checked;
        const agree2 = document.getElementById('agree2').checked;
        const agree5 = document.getElementById('agree5').checked;

        if (!userId) {
            alert('아이디를 입력해주세요.');
            document.getElementById('userId').focus();
            return;
        }

        if (!password) {
            alert('비밀번호를 입력해주세요.');
            document.getElementById('password').focus();
            return;
        }

        const passwordValidation = validatePassword(password);
        if (!passwordValidation.isValid) {
            alert(passwordValidation.message);
            document.getElementById('password').focus();
            return;
        }

        if (!passwordConfirm) {
            alert('비밀번호 확인을 입력해주세요.');
            document.getElementById('passwordConfirm').focus();
            return;
        }

        if (password !== passwordConfirm) {
            alert('비밀번호가 일치하지 않습니다.');
            document.getElementById('passwordConfirm').focus();
            return;
        }

        if (!userName) {
            alert('이름을 입력해주세요.');
            document.getElementById('userName').focus();
            return;
        }

        if (!email) {
            alert('이메일을 입력해주세요.');
            document.getElementById('email').focus();
            return;
        }

        if (!phone) {
            alert('휴대폰 번호를 입력해주세요.');
            document.getElementById('phone').focus();
            return;
        }

        if (!address) {
            alert('주소를 입력해주세요.');
            document.getElementById('address').focus();
            return;
        }

        if (!agree1) {
            alert('이용약관 동의(필수)에 동의해주세요.');
            document.getElementById('agree1').focus();
            return;
        }

        if (!agree2) {
            alert('개인정보 수집.이용 동의(필수)에 동의해주세요.');
            document.getElementById('agree2').focus();
            return;
        }

        if (!agree5) {
            alert('본인은 만 14세 이상입니다.(필수)에 동의해주세요.');
            document.getElementById('agree5').focus();
            return;
        }

        // 모든 검증 통과
        alert('회원가입이 완료되었습니다!');
        form.submit();
    });
});

// 비밀번호 강도 검증 함수
function validatePassword(password) {
    const hasEnglish = /[a-zA-Z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSpecial = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password);

    const missingElements = [];

    if (!hasEnglish) missingElements.push('영문');
    if (!hasNumber) missingElements.push('숫자');
    if (!hasSpecial) missingElements.push('특수문자');

    if (missingElements.length > 0) {
        return {
            isValid: false,
            message: `비밀번호는 영문, 숫자, 특수문자를 모두 포함해야 합니다.\n\n부족한 항목: ${missingElements.join(', ')}`
        };
    }

    return {
        isValid: true,
        message: '비밀번호가 안전합니다.'
    };
}
