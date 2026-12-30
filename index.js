const API_URL = "https://6b2a72e39778255df634a44c.mockapi.io/BusBookingApp";
const ul = document.querySelector("ul");
const filter = document.getElementById("filter");
const form = document.querySelector("form");
const submitBtn = form.querySelector("button");

let editId = null; // null matlab naya booking
let editLi = null; // screen pe kaun si li edit ho rahi hai

axios.get(API_URL).then((response) => {
  response.data.forEach((res) => display(res));
});

function handleOnSubmit(event) {
  event.preventDefault(); // page reload roko
  const obj = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    phone: document.getElementById("phone").value,
    car: document.getElementById("car").value,
  };

  if (editId === null) {
    axios.post(API_URL, obj).then((response) => {
      display(response.data);
      form.reset();
    });
  } else {
    const oldLi = editLi;
    axios.put(`${API_URL}/${editId}`, obj).then((response) => {
      display(response.data, oldLi);
      resetForm();
    });
  }
}

function display(res, oldLi) {
  const newLi = document.createElement("li");
  newLi.dataset.car = res.car; // filter ke liye bus yaad rakho
  newLi.textContent = `${res.name} - ${res.email} - ${res.phone} - ${res.car}`;

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.addEventListener("click", () => deleteList(res.id, newLi));

  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.addEventListener("click", () => editList(res, newLi));

  newLi.appendChild(deleteBtn);
  newLi.appendChild(editBtn);

  if (oldLi) {
    oldLi.replaceWith(newLi);
  } else {
    ul.appendChild(newLi);
  }
  applyFilter();
}

function editList(res, li) {
  editId = res.id;
  editLi = li;
  document.getElementById("name").value = res.name;
  document.getElementById("email").value = res.email;
  document.getElementById("phone").value = res.phone;
  document.getElementById("car").value = res.car;
  submitBtn.textContent = "Update";
}

function deleteList(id, li) {
  axios.delete(`${API_URL}/${id}`).then(() => {
    li.remove();
    if (editId === id) resetForm();
  });
}

function resetForm() {
  editId = null;
  editLi = null;
  form.reset();
  submitBtn.textContent = "Book";
}

function applyFilter() {
  ul.querySelectorAll("li").forEach((li) => {
    const match = filter.value === "" || li.dataset.car === filter.value;
    li.style.display = match ? "" : "none";
  });
}

filter.addEventListener("change", applyFilter);
