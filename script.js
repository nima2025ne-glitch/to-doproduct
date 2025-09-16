window.onload = function(){
    let items = JSON.parse(localStorage.getItem("todos")) || [];
    items.forEach(text => createItem(text));
};

function Add(){
    let pr = document.getElementById("inp").value;
    if(pr.trim() === "") return; 

    createItem(pr);

    saveItems();
    document.getElementById("inp").value = "";
}

function createItem(pr){
    let section = document.createElement("section");
    section.className = "work";

    section.innerHTML = `
        <span style="font-size: 22px; margin-right: 5px;">${pr}</span>
        <input type="checkbox">
        <button class="delete">❌</button>
    `;

    // دکمه حذف
    section.querySelector(".delete").addEventListener("click", function(){
        section.remove();
        saveItems();
    });

    document.getElementById("plus").appendChild(section);
}

function saveItems(){
    let items = [];
    document.querySelectorAll("#plus .work span").forEach(span => {
        items.push(span.textContent);
    });
    localStorage.setItem("todos", JSON.stringify(items));
}
