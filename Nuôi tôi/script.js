function formatCurrency(amount) {
    return new Intl.NumberFormat('vi-VN').format(amount);
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function showNotification(message, type = 'success') {
    alert(message);
}

