document.getElementById("btn").addEventListener("click", function () {

    let searchId = document.getElementById("searchId").value;
  
    let employees = JSON.parse(localStorage.getItem("employees")) || [];
  
    let emp = employees.find(e => e.id === searchId);
  
    let result = document.getElementById("result");
  
    if (emp) {
      result.innerHTML = `
        <h3>Employee Details</h3>
        <p><b>ID:</b> ${emp.id}</p>
        <p><b>Name:</b> ${emp.name}</p>
        <p><b>Email:</b> ${emp.email}</p>
        <p><b>Role:</b> ${emp.role}</p>
        <p><b>Salary:</b> ${emp.salary}</p>
      `;
    } else {
      result.innerHTML = `<p style="color:red;">Employee not found</p>`;
    }
  
  });
  
  