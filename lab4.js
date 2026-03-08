class Task {

constructor(text){
this.text = text
this.completed = false
this.createdAt = new Date()
this.id = Date.now()
}

toggle(){
this.completed = !this.completed
}

}


class TaskManager{

constructor(){

this.tasks = []
this.filter = "all"
this.sortType = "time"

this.input = document.getElementById("taskInput")
this.list = document.getElementById("taskList")
this.addBtn = document.getElementById("addBtn")
this.sortSelect = document.getElementById("sortSelect")

this.loadTasks()

this.addBtn.addEventListener("click",()=>this.addTask())

this.sortSelect.addEventListener("change",(e)=>{
this.sortType = e.target.value
this.render()
})

document.querySelectorAll("[data-filter]").forEach(btn=>{
btn.addEventListener("click",(e)=>{
this.filter = e.target.dataset.filter
this.render()
})
})

this.render()

}

addTask(){

const text = this.input.value.trim()

if(!text) return

const task = new Task(text)

this.tasks.push(task)

this.saveTasks()

this.input.value=""

this.render()

}

deleteTask(id){

const index = this.tasks.findIndex(t=>t.id===id)

this.tasks.splice(index,1)

this.saveTasks()

this.render()

}

editTask(id){

const task = this.tasks.find(t=>t.id===id)

const newText = prompt("Edit task",task.text)

if(newText){
task.text = newText
this.saveTasks()
this.render()
}

}

toggleTask(id){

const task = this.tasks.find(t=>t.id===id)

task.toggle()

this.saveTasks()

this.render()

}

getFilteredTasks(){

let filtered = [...this.tasks]

if(this.filter==="completed")
filtered = filtered.filter(t=>t.completed)

if(this.filter==="incomplete")
filtered = filtered.filter(t=>!t.completed)

if(this.sortType==="alpha")
filtered.sort((a,b)=>a.text.localeCompare(b.text))

if(this.sortType==="time")
filtered.sort((a,b)=>a.createdAt - b.createdAt)

return filtered

}

render(){

this.list.innerHTML=""

const tasks = this.getFilteredTasks()

tasks.forEach(task=>{

const li = document.createElement("li")

if(task.completed) li.classList.add("completed")

const left = document.createElement("div")
left.className="task-left"

const title = document.createElement("span")
title.textContent = task.text

const time = document.createElement("span")
time.className="timestamp"
time.textContent = task.createdAt.toLocaleString()

left.appendChild(title)
left.appendChild(time)

const actions = document.createElement("div")
actions.className="actions"

actions.innerHTML = `
<i class="fa-solid fa-check"></i>
<i class="fa-solid fa-pen"></i>
<i class="fa-solid fa-trash"></i>
`

actions.children[0].onclick = ()=>this.toggleTask(task.id)
actions.children[1].onclick = ()=>this.editTask(task.id)
actions.children[2].onclick = ()=>this.deleteTask(task.id)

li.appendChild(left)
li.appendChild(actions)

this.list.appendChild(li)

})

}

saveTasks(){

localStorage.setItem("tasks",JSON.stringify(this.tasks))

}

loadTasks(){

const data = JSON.parse(localStorage.getItem("tasks"))

if(!data) return

this.tasks = data.map(t=>{
const task = new Task(t.text)
task.completed = t.completed
task.createdAt = new Date(t.createdAt)
task.id = t.id
return task
})

}

}


new TaskManager()