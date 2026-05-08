// Sidebar Toggle
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    if (window.innerWidth < 992) {
        sidebar.classList.toggle('show');
        overlay.classList.toggle('show');
    } else {
        sidebar.classList.toggle('collapsed');
    }
}

// Logout Function
function logout() {
    if(confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('libro_user');
        window.location.href = 'index.html';
    }
}

// Toast Notification
function showToast(message, type = 'success') {
    const icons = { success: 'fa-check-circle', error: 'fa-times-circle', warning: 'fa-exclamation-triangle', info: 'fa-info-circle' };
    const toast = $(`<div class="toast-custom ${type}"><i class="fas ${icons[type]} toast-icon"></i><span class="toast-message">${message}</span></div>`);
    if ($('.toast-container-custom').length === 0) $('body').append('<div class="toast-container-custom"></div>');
    $('.toast-container-custom').append(toast);
    setTimeout(() => toast.fadeOut(300, function() { $(this).remove(); }), 3000);
}

// Check Authentication & Apply Roles
 $(document).ready(function() {
    const user = JSON.parse(localStorage.getItem('libro_user'));
    
    // If not logged in, redirect to login (except on login page)
    if (!user && !window.location.href.includes('index.html')) {
        window.location.href = 'index.html';
    }

    // If logged in, populate sidebar
    if (user) {
        $('#sidebarUserName').text(user.name);
        $('#sidebarUserRole').text(user.role.charAt(0).toUpperCase() + user.role.slice(1));
        $('#sidebarUserAvatar').text(user.avatar);

        // Role-based menu hiding (Front-end mock for Middleware)
        if (user.role === 'member') {
            $('#adminMenuLabel, #adminMenuItem').hide();
            // Hide add buttons for members
            $('[data-bs-target="#addBookModal"], [data-bs-target="#addMemberModal"], [data-bs-target="#issueBookModal"], [data-bs-target="#addUserModal"]').hide();
            $('.btn-action.delete, .btn-action.edit').hide();
        } else if (user.role === 'librarian') {
            $('#adminMenuLabel, #adminMenuItem').hide();
        }
    }
});