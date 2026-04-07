let fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes"];
let show = document.getElementById('show');
let editIndex = -1;


render()
function render() {
    show.innerHTML = "";
    for (let i = 0; i < fruits.length; i++) {

        if (editIndex === i) {
            show.innerHTML += `
            <li class="arraylist">
                <input type="text" id="editInput" value="${fruits[i]}">
                <button class="save-btn" data-index="${i}">Save</button>
                <button class="delete-btn" data-index="${i}">Delete</button>
              </li>`
        }
        else {
            show.innerHTML += `
            <li>
                ${fruits[i]}
                <button class="edit-btn" data-index="${i}">Edit</button>
                <button class="delete-btn" data-index="${i}">Delete</button>
            </li>`;

        }

    }
}
show.addEventListener('click', function (e) {
    let index = Number(e.target.dataset.index);
   if (e.target.classList.contains('edit-btn')) {
        editIndex = index;
        render();
    }
    else if (e.target.classList.contains('save-btn')) {
        let input = document.getElementById("editInput").value;
        fruits[index] = input;
        editIndex = -1;
        render();
    }
    else if(e.target.classList.contains('delete-btn')) {
        fruits.splice(index, 1);
        editIndex = -1;
        render();
    }
})

