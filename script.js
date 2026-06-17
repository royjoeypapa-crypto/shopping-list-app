const STORAGE_KEY = "shopping-list-items";

const addForm = document.getElementById("add-form");
const itemInput = document.getElementById("item-input");
const qtyInput = document.getElementById("qty-input");
const list = document.getElementById("list");
const totalCountEl = document.getElementById("total-count");
const doneCountEl = document.getElementById("done-count");
const clearDoneBtn = document.getElementById("clear-done-btn");
const emptyMessage = document.getElementById("empty-message");

let items = loadItems();

function loadItems() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveItems() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

function render() {
  list.innerHTML = "";

  items.forEach((item) => {
    const li = document.createElement("li");
    li.className = "item" + (item.done ? " done" : "");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "item-checkbox";
    checkbox.checked = item.done;
    checkbox.addEventListener("change", () => toggleDone(item.id));

    const name = document.createElement("span");
    name.className = "item-name";
    name.textContent = item.name;

    const qty = document.createElement("span");
    qty.className = "item-qty";
    qty.textContent = `x${item.qty}`;

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "삭제";
    deleteBtn.addEventListener("click", () => deleteItem(item.id));

    li.append(checkbox, name, qty, deleteBtn);
    list.appendChild(li);
  });

  totalCountEl.textContent = items.length;
  doneCountEl.textContent = items.filter((i) => i.done).length;
  emptyMessage.classList.toggle("hidden", items.length > 0);
}

function addItem(name, qty) {
  items.push({ id: Date.now().toString(), name, qty, done: false });
  saveItems();
  render();
}

function toggleDone(id) {
  const item = items.find((i) => i.id === id);
  if (item) item.done = !item.done;
  saveItems();
  render();
}

function deleteItem(id) {
  items = items.filter((i) => i.id !== id);
  saveItems();
  render();
}

function clearDone() {
  items = items.filter((i) => !i.done);
  saveItems();
  render();
}

addForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = itemInput.value.trim();
  const qty = Math.max(1, parseInt(qtyInput.value, 10) || 1);
  if (!name) return;

  addItem(name, qty);
  itemInput.value = "";
  qtyInput.value = "1";
  itemInput.focus();
});

clearDoneBtn.addEventListener("click", clearDone);

render();
