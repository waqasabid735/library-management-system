 $(document).ready(function() {
    // Set default date for issue form if on issue-return page
    const today = new Date().toISOString().split('T')[0];
    if($('#issueDate').length) {
        $('#issueDate').val(today);
        const dueDate = new Date();
        dueDate.setDate(dueDate.getDate() + 14);
        $('#dueDate').val(dueDate.toISOString().split('T')[0]);
    }

    // Initialize Borrowing Bar Chart
    const borrowingCtx = document.getElementById('borrowingChart');
    if (borrowingCtx) {
        new Chart(borrowingCtx.getContext('2d'), {
            type: 'bar',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [{
                    label: 'Books Issued',
                    data: [12, 19, 8, 15, 22, 10, 5],
                    backgroundColor: 'rgba(124, 58, 237, 0.7)',
                    borderRadius: 6
                }, {
                    label: 'Books Returned',
                    data: [8, 14, 6, 12, 18, 7, 4],
                    backgroundColor: 'rgba(16, 185, 129, 0.7)',
                    borderRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { position: 'top' } },
                scales: { y: { beginAtZero: true } }
            }
        });
    }

    // Initialize Books Donut Chart
    const donutCtx = document.getElementById('booksDonutChart');
    if (donutCtx) {
        new Chart(donutCtx.getContext('2d'), {
            type: 'doughnut',
            data: {
                labels: ['New Books', 'Issued', 'Available', 'Lost'],
                datasets: [{
                    data: [250, 340, 640, 20],
                    backgroundColor: ['#7c3aed', '#10b981', '#3b82f6', '#ef4444'],
                    borderWidth: 0,
                    hoverOffset: 4
                }]
            },
            options: {
                responsive: true,
                cutout: '70%',
                plugins: { legend: { position: 'bottom', labels: { padding: 20 } } }
            }
        });
    }
});

function changeChartPeriod(btn, period) {
    $(btn).siblings().removeClass('active');
    $(btn).addClass('active');
    // AJAX call would go here to update chart data based on period
    showToast('Chart updated to ' + period + ' view', 'info');
}