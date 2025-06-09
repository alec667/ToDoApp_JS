const formEl = document.getElementById("form")
const inputEl = document.getElementById("input")
const todosListEl = document.getElementById("todos")

const todos = JSON.parse(localStorage.getItem("todos"))

if (todos) {
    todos.forEach((todo) => {
        addTodo(todo)
    })
}

formEl.addEventListener("submit", function (event) {
    event.preventDefault()
    addTodo()
})

function addTodo(todo) {
    let todoText = inputEl.value

    if (todo) {
        todoText = todo.text
    }

    if (todoText) {
        const todosEl = document.createElement("li")
        if (todo && todo.completed) {
            todosEl.classList.add("completed")
        }

        todosEl.innerText = todoText

        todosEl.addEventListener("click", function () {
            todosEl.classList.toggle("completed")
            updateLocalStorage()
        })

        todosEl.addEventListener("contextmenu", function (eve) {
            eve.preventDefault()
            todosEl.remove()
            updateLocalStorage()
        })

        todosListEl.appendChild(todosEl)

        inputEl.value = ""
        updateLocalStorage()
    }
}

function updateLocalStorage() {
    const todosEl = document.querySelectorAll("li")
    const todos = []
    todosEl.forEach((noteEl) => {
        todos.push({
            text: noteEl.innerText,
            completed: noteEl.classList.contains("completed")
        })
    })

    localStorage.setItem("todos", JSON.stringify(todos))
}