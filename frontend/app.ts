interface Todo {
    id: number;
    title: string;
}

const API_URL = "http://localhost:3000/api/todos";
const listEl = document.getElementById("todoList") as HTMLUListElement;
const inputEl = document.getElementById("todoInput") as HTMLInputElement;
const addBtn = document.getElementById("addBtn") as HTMLButtonElement;

function renderTodos(items: Todo[]) {
    listEl.innerHTML = items.map((item) => `<li>${item.title}</li>`).join("");
}

async function loadTodos() {
    const res = await fetch(API_URL);
    const data: Todo[] = await res.json();
    renderTodos(data);
}

addBtn.addEventListener("click", async () => {
    const title = inputEl.value.trim();
    if (!title) return;

    await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title }),
    });

    inputEl.value = "";
    loadTodos();
});

loadTodos();
export { };
