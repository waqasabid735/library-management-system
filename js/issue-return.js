let txnData = [
    { id: "TXN-001", book: "The Alchemist", member: "Ali Khan", issue: "2024-12-01", due: "2024-12-15", return: null, status: "overdue" },
    { id: "TXN-002", book: "Atomic Habits", member: "Sara Ahmed", issue: "2024-12-05", due: "2024-12-19", return: "2024-12-18", status: "returned" },
    { id: "TXN-003", book: "Clean Code", member: "Usman Khan", issue: "2024-12-08", due: "2024-12-22", return: null, status: "issued" },
    { id: "TXN-004", book: "Deep Work", member: "Fatima Zahra", issue: "2024-12-10", due: "2024-12-24", return: null, status: "issued" },
];

 $(document).ready(function() { renderTransactions(txnData); });

function renderTransactions(data) {
    let html = '';
    const colors = ['#7c3aed','#10b981','#3b82f6','#f59e0b'];
    data.forEach((t, i) => {
        html += `<tr>
            <td><strong>#${t.id}</strong></td>
            <td><div class="d-flex align-items-center gap-2"><div class="book-cover" style="background:linear-gradient(135deg,${colors[i]},${colors[i]}88);">${t.book.charAt(0)}</div>${t.book}</div></td>
            <td>${t.member}</td>
            <td>${t.issue}</td>
            <td>${t.due}</td>
            <td>${t.return || '<span style="color:var(--text-light);">-</span>'}</td>
            <td><span class="badge-status ${t.status}"><i class="fas fa-circle" style="font-size:6px;"></i> ${t.status.charAt(0).toUpperCase()+t.status.slice(1)}</span></td>
            <td>
                ${t.status !== 'returned' ? `<button class="btn btn-sm btn-primary-custom" style="padding:4px 12px;font-size:11px;" onclick="returnBook('${t.id}')"><i class="fas fa-undo"></i> Return</button>` : '<span style="color:var(--text-light);">Completed</span>'}
            </td>
        </tr>`;
    });
    $('#txnTableBody').html(html);
}

function filterTxn(btn, type) {
    $(btn).siblings().removeClass('active');
    $(btn).addClass('active');
    if(type === 'all') renderTransactions(txnData);
    else renderTransactions(txnData.filter(t => t.status === type));
}

function issueBook() {
    const bookId = $('#issueBookSelect').val();
    if(!bookId) { showToast('Please select a book', 'error'); return; }
    showToast('Book issued successfully!', 'success');
    $('#issueBookModal').modal('hide');
}

function returnBook(txnId) {
    const txn = txnData.find(t => t.id === txnId);
    if(txn) {
        $('#returnBookInfo').html(`
            <p><strong>Book:</strong> ${txn.book}</p>
            <p><strong>Member:</strong> ${txn.member}</p>
            <p><strong>Due Date:</strong> ${txn.due}</p>
        `);
        $('#returnDate').val(new Date().toISOString().split('T')[0]);
        
        // Calculate Fine (Simulated)
        const dueDate = new Date(txn.due);
        const today = new Date();
        if(today > dueDate) {
            const daysOver = Math.ceil((today - dueDate) / (1000 * 60 * 60 * 24));
            $('#fineInfo').show();
            $('#fineAmount').text(`Overdue by ${daysOver} days. Fine: Rs. ${daysOver * 50}`);
        } else {
            $('#fineInfo').hide();
        }
        
        $('#returnBookModal').modal('show');
    }
}

function confirmReturn() {
    showToast('Book returned successfully!', 'success');
    $('#returnBookModal').modal('hide');
    // Here you would normally update the array and re-render
}