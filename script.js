let todoInput = document.querySelector('#todo_input');
let todoTime = document.querySelector('#todo_time');
let todoDate = document.querySelector('#todo_date');
let addButton = document.querySelector('#todo_add');
let showTodo = document.querySelector('.show_todo');

let todoList = JSON.parse(localStorage.getItem('todoList')) || [];

addButton.addEventListener('click',() => {
    if(isEmpty()){
        addButton.style.display = 'block';
    }
    else{
        addButton.style.display = 'inline-block';
        todoList.push({work : todoInput.value,time : todoTime.value,date : todoDate.value});
        clickclick();
        todoInput.value = "";
        todoTime.value = "";
        todoDate.value = "";
        store();
    }
})

let isEmpty = () => {
    if(todoInput.value !== '' && todoTime.value !== '' && todoDate.value !== ''){
        return false;
    }
    else{
        return true;
    }
}

let clickclick = () => {
    showTodo.innerHTML = ``;
    for(let i in todoList){
        showTodo.innerHTML += `<div>
        <span class='work'>${todoList[i].work}</span>
        <span class='time'>${todoList[i].time}</span>
        <span class='date'>${todoList[i].date}</span>
        <button class='delete' id='${i}' onclick='removeTodo(${i})'>Remove</button><div>`;
    };
};

clickclick();

const removeTodo = (idx) => {
    todoList.splice(idx,1);
    store();
    clickclick();
}


let store = () =>{
    localStorage.setItem('todoList',JSON.stringify(todoList));
}


//Scripting for background image
let body = document.querySelector('body');
let slider = document.querySelector('#background_slider');
let idx = 0;
let images = ["notebook1.jpg","notebook2.jpg","notebook3.jpg","notebook4.jpg","notebook5.jpg","notebook6.jpg","notebook7.jpg","notebook8.jpg","notebook9.jpg"]
slider.addEventListener('click',() => {
    if(idx < images.length){
        body.style.backgroundImage = `url(${images[idx++]})`;
        if(idx === images.length){
            idx = 0;
        }
    }
})