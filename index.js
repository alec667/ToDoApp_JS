const formEl = document.getElementById("form")
const inputEl = document.getElementById("input")
const todosListEl = document.getElementById("todos")

formEl.addEventListener("submit", function (event) {
    event.preventDefault()
    addTodo()
})

function addTodo() {

    const todoText = inputEl.value

    if (todoText) {
        const todosEl = document.createElement("li")
        todosEl.innerText = todoText

        todosEl.addEventListener("click", function () {
            todosEl.classList.toggle("completed")
        })

        todosEl.addEventListener("contextmenu", function (eve) {
            eve.preventDefault()
            todosEl.remove()
        })

        todosListEl.appendChild(todosEl)


        inputEl.value = ""
    }
}