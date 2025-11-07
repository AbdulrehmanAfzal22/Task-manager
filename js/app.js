let add = document.getElementById("add");
let clear = document.getElementById("clear");
let load = document.getElementById("load");
let title = document.getElementById("title");
let des = document.getElementById("description");
let dark = document.getElementById("dark");
let body = document.body;
let container = document.getElementById("container");
let task = document.getElementById("task")

let darkMode = localStorage.getItem("darkMode") === "true"; 


if (darkMode) enableDarkMode();
else disableDarkMode();

dark.addEventListener("click", function () {
  darkMode = !darkMode;

  if (darkMode) {
    enableDarkMode();
  } else {
    disableDarkMode();
  }


  localStorage.setItem("darkMode", darkMode);
});

function enableDarkMode() {
  body.style.backgroundColor = "#121212";
  body.style.color = "#f1f1f1";
  container.style.backgroundColor = "#1e1e1e";
  container.style.borderColor = "#333";
  dark.innerText = " Light Mode";
}

function disableDarkMode() {
  body.style.background = "white";
  body.style.color = "black";
  container.style.backgroundColor = "white";
  container.style.borderColor = "black";
  dark.innerText = " Dark Mode";
}



add.addEventListener("click", function () {
  const t = title.value.trim();
  const d = des.value.trim();
  if (!t || !d) return alert("Please enter both title and description!");

  let newTask = document.createElement("div");
  newTask.classList.add("tasks");
  newTask.innerHTML = `
    <h3>${t}</h3>
    <p>${d}</p>
    <p>${t} - <span class="status">PENDING</span> (${new Date().toLocaleString()})</p>
    <div class="task-buttons">
      <button class="success">Done</button>
      <button class="edit">Edit</button>
      <button class="remove">Delete</button>
    </div>
  `;

  task.appendChild(newTask);

  
  let successBtn = newTask.querySelector(".success");
    let remove = newTask.querySelector(".remove");

    let status = newTask.querySelector(".status")
  successBtn.addEventListener("click", function () {
     
if (newTask.style.backgroundColor !== "green") {
  newTask.style.backgroundColor = "green";
  successBtn.style.background = "blue";
      status.innerHTML = "COMPLETED"
} else {
  newTask.style.backgroundColor = "#1e40af";
  successBtn.style.background = "green";
      status.innerHTML = "PENDING"      }
 

  });

 remove.addEventListener("click", function () {
    newTask.remove();
  });

  clear.addEventListener("click",function () {
    
    newTask.remove();

})




  title.value = "";
  des.value = "";
});

