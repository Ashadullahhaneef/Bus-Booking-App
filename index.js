API_URL = "https://6b2a72e39778255df634a44c.mockapi.io/BusBookingApp";
const ul = document.querySelector("ul");

axios.get(API_URL).then((response) => {
  result = response.data;
  result.forEach((res) => {
    display(res);
  });
});

function handleOnSubmit(event) {
  const obj = {
    name: event.target.name.value,
    email: event.target.email.value,
    phone: event.target.phone.value,
    car: event.target.car.value,
  };
  axios.post(API_URL, obj).then((response) => {
    display(response.data);
  });
}

function display(res) {
  const newLi = document.createElement("li");
  newLi.id = res.id;
  newLi.textContent = `${res.name} - ${res.email} - ${res.phone} - ${res.car}`;
  const deleteBtn = document.createElement("button");
  deleteBtn.id = res.id;
  deleteBtn.textContent = "Delete";
  deleteBtn.addEventListener("click",() =>{
    deleteList(res.id,newLi)
  })
  const editBtn = document.createElement("button");
  editBtn.id = res.id;
  editBtn.addEventListener("click",function(){
    editList(res.id)
  })
  editBtn.textContent = "editBtn";
  newLi.appendChild(deleteBtn);
  newLi.appendChild(editBtn);
  ul.appendChild(newLi);
}

