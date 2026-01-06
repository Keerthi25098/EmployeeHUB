let employees = JSON.parse(localStorage.getItem("employees")) || [];
let currentIndex = -1;

const searchBtn = document.getElementById("searchBtn");
const updateForm = document.getElementById("updateForm");
const msg = document.getElementById("msg");

const empName = document.getElementById("empName");
const empEmail = document.getElementById("empEmail");
const empRole = document.getElementById("empRole");
const empSalary = document.getElementById("empSalary");

// 🔍 SEARCH EMPLOYEE
searchBtn.addEventListener("click", () => {
    const searchId = document.getElementById("searchId").value.trim();

    employees = JSON.parse(localStorage.getItem("employees")) || [];
    currentIndex = employees.findIndex(emp => emp.id === searchId);

    if (currentIndex === -1) {
        msg.textContent = "Employee not found";
        updateForm.reset();
        return;
    }

    const emp = employees[currentIndex];
    empName.value = emp.name;
    empEmail.value = emp.email;
    empRole.value = emp.role;
    empSalary.value = emp.salary;

    msg.textContent = "Employee loaded";
});

// ✏️ UPDATE EMPLOYEE
updateForm.addEventListener("submit", (e) => {
    e.preventDefault();

    if (currentIndex === -1) {
        msg.textContent = "Search employee first";
        return;
    }

    employees[currentIndex] = {
        ...employees[currentIndex],
        name: empName.value,
        email: empEmail.value,
        role: empRole.value,
        salary: empSalary.value
    };

    localStorage.setItem("employees", JSON.stringify(employees));
    msg.textContent = "Employee updated successfully";
});

// 🗑 DELETE EMPLOYEE
document.querySelector(".delete-btn").addEventListener("click", () => {
    if (currentIndex === -1) {
        msg.textContent = "Search employee first";
        return;
    }

    if (!confirm("Are you sure you want to delete this employee?")) return;

    employees.splice(currentIndex, 1);
    localStorage.setItem("employees", JSON.stringify(employees));

    updateForm.reset();
    document.getElementById("searchId").value = "";
    currentIndex = -1;

    msg.textContent = "Employee deleted successfully";
});
