import { useState } from "react";

const Todo = () => {
    const [todoData, setTodoData] = useState([]);
    const [newTodo, setNewTodo] = useState('');
    const [newId, setNewId] = useState(0);


    function handleSubmit(e) {
        e.preventDefault();
        setTodoData(prevData => {
            setNewId(newId + 1);
            return [...prevData, {id:newId, title:newTodo, isDone:false}]
        });
        setNewTodo('')
    }
    function toggoleStatus(id, isChecked) {
        setTodoData(currentValue => {
            return currentValue.map(item =>{
                if (item.id === id) {
                    return {...item, isDone:isChecked}
                }
                return item;
            })
        });
    }
    function deleteTodo(id) {
        setTodoData(currentValue =>{
            return currentValue.filter(item => item.id !== id);
        })
    }

    return ( <>
        <h2>Todo CRUD</h2>
        <form onSubmit={handleSubmit}>
            <input placeholder="enter todo" value={newTodo} onChange={e => setNewTodo(e.target.value)} />
                <br/>
            <button>Add</button>
        </form>
        <div>
            <h3>To Do List</h3>
            <ol>
                {todoData.map(todo =>{
                    return <li key={todo.id}>
                    <label className="todo-list">
                        <input type='checkbox' checked={todo.isDone} onChange={e => toggoleStatus(todo.id, e.target.checked)}/>
                        { todo.title}
                    </label>
                    <button className="red-btn" onClick={() => deleteTodo(todo.id)}>X</button>
                    </li>
                })}
            </ol>
        </div>
    </> );
}

export default Todo;
