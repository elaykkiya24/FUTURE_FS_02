const form = document.getElementById("leadForm");

const leadList = document.getElementById("leadList");

form.addEventListener("submit", function(e){

  e.preventDefault();

  const name = document.getElementById("name").value;

  const email = document.getElementById("email").value;

  const phone = document.getElementById("phone").value;

  const course = document.getElementById("course").value;

  const status = document.getElementById("status").value;

  const row = document.createElement("tr");

  row.innerHTML = `
    <td>${name}</td>
    <td>${email}</td>
    <td>${phone}</td>
    <td>${course}</td>
    <td>${status}</td>
    <td>
      <button class="deleteBtn">Delete</button>
    </td>
  `;

  leadList.appendChild(row);

  form.reset();

  row.querySelector(".deleteBtn").addEventListener("click", function(){
    row.remove();
  });

});