let employees = JSON.parse(localStorage.getItem("employees")) || [];

// SECTION TOGGLE
function showSection(id) {
    document.querySelectorAll(".section").forEach(sec => sec.classList.add("hidden"));
    document.getElementById(id).classList.remove("hidden");
    if (id === "view") loadEmployees();
}

// ADD
document.getElementById("employeeForm").addEventListener("submit", e => {
    e.preventDefault();

    let emp = {
        id: empId.value.trim(),
        name: empName.value.trim(),
        email: empEmail.value.trim(),
        role: empRole.value.trim(),
        salary: empSalary.value.trim()
    };

    if (employees.find(e => e.id === emp.id)) {
        addMsg.innerText = "Employee already exists";
        return;
    }

    employees.push(emp);
    localStorage.setItem("employees", JSON.stringify(employees));
    addMsg.innerText = "Employee added successfully";
    e.target.reset();
});

// VIEW
function loadEmployees() {
    employeeList.innerHTML = "";
    viewResult.innerHTML = "Click an employee";

    employees.forEach(emp => {
        let div = document.createElement("div");
        div.className = "details";
        div.innerHTML = `${emp.name}<br><img src="assets/man.png">`;

        div.onclick = () => {
            viewResult.innerHTML = `
                <b>ID:</b> ${emp.id}<br>
                <b>Name:</b> ${emp.name}<br>
                <b>Email:</b> ${emp.email}<br>
                <b>Role:</b> ${emp.role}<br>
                <b>Salary:</b> ${emp.salary}
            `;
        };
        employeeList.appendChild(div);
    });
}

// SEARCH
function searchEmployee() {
    let id = searchId.value.trim();
    let emp = employees.find(e => e.id === id);

    searchResult.innerHTML = emp
        ? `<b>${emp.name}</b> (${emp.role})`
        : "Employee not found";
}

// LOAD FOR UPDATE
function loadEmployee() {
    let emp = employees.find(e => e.id === updateId.value.trim());
    if (!emp) {
        updateMsg.innerText = "Employee not found";
        return;
    }

    uName.value = emp.name;
    uEmail.value = emp.email;
    uRole.value = emp.role;
    uSalary.value = emp.salary;
}

// UPDATE
updateForm.addEventListener("submit", e => {
    e.preventDefault();
    let emp = employees.find(e => e.id === updateId.value.trim());
    if (!emp) return;

    emp.name = uName.value;
    emp.email = uEmail.value;
    emp.role = uRole.value;
    emp.salary = uSalary.value;

    localStorage.setItem("employees", JSON.stringify(employees));
    updateMsg.innerText = "Employee updated";
});

// DELETE
function deleteEmployee() {
    let id = updateId.value.trim();
    employees = employees.filter(e => e.id !== id);
    localStorage.setItem("employees", JSON.stringify(employees));
    updateMsg.innerText = "Employee deleted";
    updateForm.reset();
}
