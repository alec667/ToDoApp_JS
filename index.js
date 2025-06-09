const formEl = document.getElementById("form")
const inputEl = document.getElementById("input")
const todosListEl = document.getElementById("todos")

formEl.addEventListener("submit", function (event) {
    event.preventDefault()

    const todoText = inputEl.value

    if (todoText) {
        const todosEl = document.createElement("li")
        todosEl.innerText = todoText

        todosEl.addEventListener("click", function () {
            todosEl.classList.toggle("completed")
        })

        todosListEl.appendChild(todosEl)



       inputEl.value=""
    }
})