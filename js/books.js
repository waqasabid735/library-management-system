let booksData = [
    { id: 1, title: "The Alchemist", author: "Paulo Coelho", isbn: "978-0062315007", category: "Fiction", qty: 10, avail: 5 },
    { id: 2, title: "Atomic Habits", author: "James Clear", isbn: "978-0735211292", category: "Self-Help", qty: 8, avail: 3 },
    { id: 3, title: "Clean Code", author: "Robert C. Martin", isbn: "978-0132350884", category: "Technology", qty: 5, avail: 1 },
    { id: 4, title: "Deep Work", author: "Cal Newport", isbn: "978-1455586696", category: "Self-Help", qty: 12, avail: 7 },
    { id: 5, title: "Sapiens", author: "Yuval Noah Harari", isbn: "978-0062316097", category: "History", qty: 15, avail: 4 },
    { id: 6, title: "1984", author: "George Orwell", isbn: "978-0451524935", category: "Fiction", qty: 20, avail: 0 },
];

 $(document).ready(function() {
    renderBooks(booksData);
});

function renderBooks(data) {
    let html = '';
    const colors = ['#7c3aed','#10b981','#3b82f6','#f59e0b','#ef4444','#ec4899'];
    
    data.forEach((book, index) => {
        const statusClass = book.avail > 0 ? 'available' : 'issued';
        const statusText = book.avail > 0 ? 'Available' : 'All Issued';
        
        html += `<tr>
            <td>
                <div class="d-flex align-items-center gap-2">
                    <div class="book-cover" style="background:linear-gradient(135deg,${colors[index % colors.length]},${colors[(index+2) % colors.length]}88);">${book.title.charAt(0)}</div>
                    <div><strong>${book.title}</strong><br><small style="color:var(--text-light);">${book.isbn}</small></div>
                </div>
            </td>
            <td>${book.isbn}</td>
            <td>${book.author}</td>
            <td><span class="badge-status pending">${book.category}</span></td>
            <td>${book.qty}</td>
            <td><strong style="color:${book.avail > 0 ? 'var(--success)' : 'var(--danger)'}">${book.avail}</strong></td>
            <td><span class="badge-status ${statusClass}"><i class="fas fa-circle" style="font-size:6px;"></i> ${statusText}</span></td>
            <td>
                <div class="action-btns">
                    <button class="btn-action view" title="View"><i class="fas fa-eye"></i></button>
                    <button class="btn-action edit" title="Edit" onclick="editBook(${book.id})"><i class="fas fa-edit"></i></button>
                    <button class="btn-action delete" title="Delete" onclick="deleteBook(${book.id})"><i class="fas fa-trash"></i></button>
                </div>
            </td>
        </tr>`;
    });
    
    $('#booksTableBody').html(html);
}

// AJAX Search Simulation
function searchBooks() {
    const query = $('#bookSearch').val().toLowerCase();
    const filtered = booksData.filter(b => 
        b.title.toLowerCase().includes(query) || 
        b.author.toLowerCase().includes(query) || 
        b.isbn.includes(query)
    );
    renderBooks(filtered);
}

function filterBooks(btn, type) {
    $(btn).siblings().removeClass('active');
    $(btn).addClass('active');
    
    let filtered = booksData;
    if(type === 'available') filtered = booksData.filter(b => b.avail > 0);
    else if(type === 'issued') filtered = booksData.filter(b => b.avail === 0);
    else if(type === 'low') filtered = booksData.filter(b => b.avail <= 2 && b.avail > 0);
    
    renderBooks(filtered);
}

function saveBook() {
    // Validation & AJAX POST simulation
    const title = $('#bookTitle').val();
    if(!title) { showToast('Please enter book title', 'error'); return; }
    showToast('Book saved successfully!', 'success');
    $('#addBookModal').modal('hide');
}

function editBook(id) {
    const book = booksData.find(b => b.id === id);
    if(book) {
        $('#bookModalTitle').text('Edit Book');
        $('#bookTitle').val(book.title);
        $('#addBookModal').modal('show');
    }
}

function deleteBook(id) {
    if(confirm('Are you sure?')) {
        booksData = booksData.filter(b => b.id !== id);
        renderBooks(booksData);
        showToast('Book deleted', 'error');
    }
}