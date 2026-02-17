
const users = [
    {name: "Rahul", email: "rahul@mail.com", role: "Student", status: "Active"},
    {name: "Anita", email: "anita@mail.com", role: "Instructor", status: "Blocked"}
];


const userTable = document.getElementById("userTable");

if(userTable){
    users.forEach(user => {
        userTable.innerHTML += `
            <tr>
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td>${user.role}</td>
                <td>${user.status}</td>
                <td>
                    <button onclick="toggleStatus(this)">Toggle</button>
                </td>
            </tr>
        `;
    });
}


function toggleStatus(btn){
    const row = btn.parentElement.parentElement;
    const statusCell = row.children[3];
    statusCell.innerText = 
        statusCell.innerText === "Active" ? "Blocked" : "Active";
}
