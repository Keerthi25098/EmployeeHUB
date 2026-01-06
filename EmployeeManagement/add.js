const form = document.getElementById("employeeForm");

if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        let empId = document.getElementById("empId").value.trim();
        let empName = document.getElementById("empName").value.trim();
        let empEmail = document.getElementById("empEmail").value.trim();
        let empRole = document.getElementById("empRole").value.trim();
        let empSalary = document.getElementById("empSalary").value.trim();

        let employees = JSON.parse(localStorage.getItem("employees")) || [];

        let exist = employees.find(emp => emp.id === empId);
        if (exist) {
            alert("Employee already exists");
            return;
        }
 
        let employee = {
            id: empId,
            name: empName,
            email: empEmail,
            role: empRole,
            salary: empSalary
        };

        employees.push(employee);
        localStorage.setItem("employees", JSON.stringify(employees));

        alert("Employee added successfully");
        form.reset();
    });
}
