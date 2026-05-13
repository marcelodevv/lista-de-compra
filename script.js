const buttonAddItem = document.getElementById('buttonAddItem');

buttonAddItem.addEventListener("click", function(){
    const inputTask = document.getElementById("inputTask")
    const inputTaskValue = inputTask.value  
    
    if(!inputTaskValue == ''){
        const ul = document.querySelector("ul")
        const li = document.createElement("li")
        li.classList.add("card")

        li.innerHTML = `
            <div class="left-itens">
                <input type="checkbox" onChange="toggleTask(this)">
                <span>${inputTaskValue}</span>
            </div>

            <button style="background-color: transparent; border: none;" onClick="deleteTask(this)">
                <i class="fa fa-trash" aria-hidden="true"></i>
            </button>
        `;

        ul.appendChild(li);

        inputTask.value = ""
    }
})

function deleteTask(button) {
    button.parentElement.remove();

    const ul = document.querySelector("ul")
    
    const message = document.createElement("p")
    const icon = document.createElement("i")
    icon.innerHTML = '<i class="fa fa-exclamation-triangle" aria-hidden="true"></i>'
    message.textContent = "Item removido da lista"
    message.style.color = "red"

    message.prepend(icon)
    ul.append(message)

    setTimeout(() => {
        message.remove()
    }, 3000)
}

function toggleTask(checkbox) {
    const taskText = checkbox.nextElementSibling;

    if(checkbox.checked) {
        taskText.style.textDecoration = "line-through";
    } else {
        taskText.style.textDecoration = "none"
    }
}