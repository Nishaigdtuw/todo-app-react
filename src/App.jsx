import AddTodo from "./components/AddTodo";
import AppName from "./components/AppName";


import "./App.css";
import TodoItem from "./components/TodoItem";
import TodoItems from "./components/TodoItems";
import { useState } from "react";
import WelcomeMessage from "./components/WelcomeMessage";

function App() {
  // const initialTodoItems=[
  //   {
  //     name:"buy Milk",
  //     dueDate:"4/10/2023"
  //   },
  //   {
  //     name:"Go to College",
  //     dueDate:"4/10/2023"
  //   },
  //   {
  //     name:"Like this video",
  //     dueDate:"right now"
  //   }


  // ]
  const [todoItems,setTodoItems]=useState([]);


  const handleNewItem=(itemName,itemDueDate)=>{
    
    setTodoItems((currValue)=>
      [
        ...currValue,{name:itemName, dueDate:itemDueDate}
      ]
    );
  };
  
  const handleDeleteItem=(todoItemName)=>{
    const newTodoItems=todoItems.filter(item=> item.name != todoItemName);
    setTodoItems(newTodoItems);
  
    console.log(`Item deleted : ${todoItemName}`)

  }

  return (
    <center className="todo-content">
      <AppName />
      <AddTodo onNewItem={handleNewItem}/>
      {todoItems.length ===0 && <WelcomeMessage/>}
      
      <TodoItems todoItems={todoItems} OnDeleteClick={handleDeleteItem}/>
      
    </center>
  );
}

export default App;
