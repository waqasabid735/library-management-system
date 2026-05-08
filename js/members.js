let membersData = [
    { id: 1, name: "Ali Khan", email: "ali@email.com", phone: "0300-1234567", joined: "2024-01-15", borrowed: 2, status: "active", initials: "AK", color: "#f59e0b" },
    { id: 2, name: "Sara Ahmed", email: "sara@email.com", phone: "0301-9876543", joined: "2024-03-22", borrowed: 1, status: "active", initials: "SA", color: "#3b82f6" },
    { id: 3, name: "Usman Khan", email: "usman@email.com", phone: "0321-5554444", joined: "2024-06-10", borrowed: 3, status: "active", initials: "UK", color: "#8b5cf6" },
    { id: 4, name: "Fatima Zahra", email: "fatima@email.com", phone: "0333-2221111", joined: "2024-08-05", borrowed: 0, status: "pending", initials: "FZ", color: "#ec4899" },
    { id: 5, name: "Hassan Ali", email: "hassan@email.com", phone: "0345-1112222", joined: "2023-11-20", borrowed: 0, status: "inactive", initials: "HA", color: "#14b8a6" },
];

 $(document).ready(function() { renderMembers(membersData); });

function renderMembers(data) {
    let html = '';
    data.forEach(m => {
        html += `<tr>
            <td><div class="d-flex align-items-center gap-2"><div class="member-avatar" style="background:linear-gradient(135deg,${m.color},${m.color}99);">${m.initials}</div><strong>${m.name}</strong></div></td>
            <td>${m.email}</td>
            <td>${m.phone}</td>
            <td>${m.joined}</td>
            <td><strong>${m.borrowed}</strong></td>
            <td><span class="badge-status ${m.status}"><i class="fas fa-circle" style="font-size:6px;"></i> ${m.status.charAt(0).toUpperCase()+m.status.slice(1)}</span></td>
            <td><div class="action-btns"><button class="btn-action edit" onclick="editMember(${m.id})"><i class="fas fa-edit"></i></button><button class="btn-action delete" onclick="deleteMember(${m.id})"><i class="fas fa-trash"></i></button></div></td>
        </tr>`;
    });
    $('#membersTableBody').html(html);
}

function searchMembers() {
    const q = $('#memberSearch').val().toLowerCase();
    renderMembers(membersData.filter(m => m.name.toLowerCase().includes(q) || m.email.toLowerCase().includes(q)));
}

function filterMembers(btn, type) {
    $(btn).siblings().removeClass('active');
    $(btn).addClass('active');
    if(type === 'all') renderMembers(membersData);
    else renderMembers(membersData.filter(m => m.status === type));
}

function saveMember() {
    const name = $('#memberFirstName').val();
    if(!name) { showToast('Please enter first name', 'error'); return; }
    showToast('Member saved successfully!', 'success');
    $('#addMemberModal').modal('hide');
}

function editMember(id) {
    const m = membersData.find(x => x.id === id);
    if(m) {
        $('#memberModalTitle').text('Edit Member');
        $('#memberFirstName').val(m.name.split(' ')[0]);
        $('#memberLastName').val(m.name.split(' ')[1] || '');
        $('#addMemberModal').modal('show');
    }
}

function deleteMember(id) {
    if(confirm('Delete this member?')) {
        membersData = membersData.filter(m => m.id !== id);
        renderMembers(membersData);
        showToast('Member deleted', 'error');
    }
}