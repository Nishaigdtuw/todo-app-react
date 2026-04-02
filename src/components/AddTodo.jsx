import { useState,useRef } from "react";
import { MdAddCircleOutline } from "react-icons/md";

function AddTodo({ onNewItem }) {
 
  const todoNameElement=useRef(0);
  const dueDateElement=useRef();

  const handleAddButtonClicked = (event) => {
    
    event.preventDefault();
    const todoName=todoNameElement.current.value;
    const dueDate=dueDateElement.current.value;
    todoNameElement.current.value="";
    dueDateElement.current.value="";
    console.log(`${todoName} due on ${dueDate}`)
    onNewItem(todoName, dueDate);
    
  };

  return (
    <div className="container text-center">
      <form className="row kg-row" onSubmit={handleAddButtonClicked} >
        <div className="col-6">
          <input
            type="text"
            ref={todoNameElement}
            placeholder="Enter TODO Here"
            
            
          />
        </div>
        <div className="col-4">
          <input type="date" ref={dueDateElement}   />
        </div>
        <div className="col-2">
          <button
            
            className="btn btn-success kg-button"
            
          >
            <MdAddCircleOutline />
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddTodo;
