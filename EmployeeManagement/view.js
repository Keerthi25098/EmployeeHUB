const container = document.querySelector(".container");
const result = document.getElementById("result");

let employees = JSON.parse(localStorage.getItem("employees")) || [];

container.innerHTML = "";

if (employees.length === 0) {
    result.innerHTML = "<p>No employees found</p>";
} else {
    employees.forEach(emp => {
        let div = document.createElement("div");
        div.className = "details";
        div.setAttribute("data-id", emp.id);

        /* Employee Name */
        let name = document.createElement("p");
        name.textContent = emp.name;

        /* Employee Image */
        let img = document.createElement("img");
        img.src = "./assets/women2.png";
        img.alt = "Employee";

        /* Append name & image */
        div.appendChild(name);
        div.appendChild(img);

        /* Click event */
        div.addEventListener("click", () => {
            result.innerHTML = `
                <h3>Employee Details</h3>
                <p><b>ID:</b> ${emp.id}</p>
                <p><b>Name:</b> ${emp.name}</p>
                <p><b>Email:</b> ${emp.email}</p>
                <p><b>Role:</b> ${emp.role}</p>
                <p><b>Salary:</b> ${emp.salary}</p>
            `;
        });

        container.appendChild(div);
    });
}
