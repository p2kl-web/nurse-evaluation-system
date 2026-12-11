const apiUrl = '/admin/employees';

document.getElementById('employeeForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value;
  const yearsOfExperience = document.getElementById('yearsOfExperience').value;

  try {
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, yearsOfExperience: Number(yearsOfExperience) }),
    });
    if (response.ok) {
      fetchEmployees(); // Refresh the employee list
    }
  } catch (err) {
    console.error('Error:', err);
  }
});

async function fetchEmployees() {
    try {
      const response = await fetch(apiUrl);
      const employees = await response.json();
  
      const employeeList = document.getElementById('employeeList');
      employeeList.innerHTML = ''; // Clear existing list
  
      employees.forEach(employee => {
        const li = document.createElement('li');
        li.innerHTML = `
          ${employee.name} - ${employee.yearsOfExperience/31556952000} years
          <button  id="del">Delete</button>
          <button  id="edit" >Edit</button>
          
        `;
        
        employeeList.appendChild(li);
        li.querySelector("#edit").addEventListener("click",e=>showEditForm(JSON.stringify(employee)));
        li.querySelector("#del").addEventListener("click",e=>deleteEmployee(employee._id));

      });
    } catch (err) {
      console.error('Error:', err);
    }
  }
  

fetchEmployees();

let editingEmployeeId = null;

function showEditForm(employee) {
    employee = JSON.parse(employee);
  editingEmployeeId = employee._id;
  document.getElementById('editName').value = employee.name;
  document.getElementById('editYearsOfExperience').value = employee.yearsOfExperience/31556952000;
  document.getElementById('editFormContainer').style.display = 'block';
}

document.getElementById('editForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const name = document.getElementById('editName').value;
  const yearsOfExperience = document.getElementById('editYearsOfExperience').value;

  try {
    const response = await fetch(`${apiUrl}/${editingEmployeeId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, yearsOfExperience: Number(yearsOfExperience) }),
    });
    if (response.ok) {
      editingEmployeeId = null;
      document.getElementById('editFormContainer').style.display = 'none';
      fetchEmployees();
    }
  } catch (err) {
    console.error('Error:', err);
  }
});


async function deleteEmployee(id) {
    try {
        console.log(1);
      const response = await fetch(`${apiUrl}/${id}`, { method: 'DELETE' });
      if (response.ok) {
        fetchEmployees(); // Refresh the employee list
      }
    } catch (err) {
      console.error('Error:', err);
    }
  }
  