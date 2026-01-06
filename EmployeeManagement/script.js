function addEmployee() {
    let id = document.getElementById("empId").value;
    let name = document.getElementById("empName").value;
    let email = document.getElementById("empEmail").value;
    let role = document.getElementById("empRole").value;
  
    // Get existing employees or empty array
    let employees = JSON.parse(localStorage.getItem("employees")) || [];
  
    // Check if employee already exists
    let exists = employees.some(emp => emp.id === id);
  
    if (exists) {
      alert("Employee already exists!");
      return;
    }
    
    // New employee object
    let employee = {
      id,
      name,
      email,
      role
    };
  
    employees.push(employee);
  
    // Save back to localStorage
    localStorage.setItem("employees", JSON.stringify(employees));
  
    alert("Employee added successfully!");
  }
  
  function getEmployee() {
    let searchId = document.getElementById("searchId").value;
  
    let employees = JSON.parse(localStorage.getItem("employees")) || [];
  
    let employee = employees.find(emp => emp.id === searchId);
  
    let result = document.getElementById("result");
  
    if (employee) {
      result.innerHTML = `
        <b>ID:</b> ${employee.id}<br>
        <b>Name:</b> ${employee.name}<br>
        <b>Email:</b> ${employee.email}<br>
        <b>Role:</b> ${employee.role}
      `;
    } else {
      result.innerHTML = "Employee not found ❌";
    }
  }
  