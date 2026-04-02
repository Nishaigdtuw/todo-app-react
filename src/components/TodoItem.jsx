import { MdDelete } from "react-icons/md";
function TodoItem({todoName,todoDate,OnDeleteClick}) {



  return (
    <div className="container ">
      <div className="row kg-row">
        <div className="col-6">{todoName}</div>
        <div className="col-4">{todoDate}</div>
        <div className="col-2">
          <button type="button" className="btn btn-danger kg-button" onClick={
            ()=>OnDeleteClick(todoName)

          }>
            <MdDelete />
          </button>
        </div>
      </div>
    </div>
  );
}

export default TodoItem;
