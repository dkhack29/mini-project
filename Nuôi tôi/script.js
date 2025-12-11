// Common JavaScript functions for all pages

// This file can be used for shared functionality across all forms
// Currently, each form has its own script, but common utilities can be added here

// Example: Format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('vi-VN').format(amount);
}

// Example: Validate email (if needed in future)
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Example: Show notification (can be enhanced)
function showNotification(message, type = 'success') {
    // Simple alert for now, can be enhanced with a toast notification
    alert(message);
}

