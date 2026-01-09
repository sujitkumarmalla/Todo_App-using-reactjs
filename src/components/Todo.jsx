import "./Todo.css";
import {  useState } from "react";

import { TodoForm } from "./TodoForm";
import { TodoList } from "./TodoList";
import { TodoData } from "./TodoData";
const todoKey = "reactTodo";

export  const Todo=()=>{
const [Task,setTask]=useState(()=>{
    const rawTodos=localStorage.getItem(todoKey);
    if(!rawTodos) return [];
    return JSON.parse(rawTodos);
});

const handleFormSubmit=(inputValue)=>{
        // event.preventDefault();
        const {id,content,checked}=inputValue;
        //to check conntent empty or not
        if(!content) return ;
        //to check if the data is already exsting or not
        // if(Task.includes(inputValue))
        //      {
        //     return;     
        // }

        const ifTodoMatchMatched=Task.find((curTask)=>curTask.content===content);
        if(ifTodoMatchMatched) return;

        setTask((prevTask)=> [...prevTask,{id,content,checked}]);   
    };
//add data to local storage
localStorage.setItem(todoKey,JSON.stringify(Task));

const handleDeleteTodo=(value)=>{
    console.log(Task);
     console.log(value);
     const updateTask=Task.filter((curTask)=> curTask.content!== value);
     setTask(updateTask);
}
//handle clear all
const handleButtonClear=()=>{
    setTask([]);
}
//todo onHandleCheckedTodo function
const handleCheckedTodo=(content)=>{
const updatedTask=Task.map((curTask)=>{
if(curTask.content===content){
    return {...curTask,checked:!curTask.checked}
}else{
    return curTask;
}
})
setTask(updatedTask)
}
    return (
        <section className="todo-container">
            <header>
                <h1>Todo List App</h1>
               <TodoData />
            </header>
            <section>
          <TodoForm onAddTodo={handleFormSubmit}/>
          </section>
            <section className="myUnOrdList">
                <ul>
                    {Task.map((curTask)=>{
                        return(
                          <TodoList key={curTask.id} data={curTask.content}
                          checked={curTask.checked} 
                          onHandleDeleteTodo={handleDeleteTodo}
                          onHandleCheckedTodo={handleCheckedTodo}/>  
                        )
                    })}
                </ul>
            </section>
            <section>
                <button className="clear" onClick={handleButtonClear}>Clear All</button>
            </section>
        </section>
    )
 }