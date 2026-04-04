import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { v4 as uuidv4 } from 'uuid';
import { MdDeleteSweep } from "react-icons/md";
import { FaEdit } from "react-icons/fa";
function App() {
  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])
const [editId, setEditId] = useState(null) // track edit mode
const [showFinished, setshowFinished] = useState(true)

const saveToLS = () => {
  localStorage.setItem("todos",JSON.stringify(todos))
}

const toggleFinsished = () => {
  setshowFinished(!showFinished)
}


useEffect(()=>{
  let todoString = localStorage.getItem("todos")
  if(todoString){

    let todos = JSON.parse(localStorage.getItem("todos"))
    setTodos(todos)
  }
},[])
  



const handleEdit = (id) => {
  const t = todos.find(item => item.id === id);
  if (!t) return; // safety check
  setTodo(t.todo);
  setEditId(id);
  saveToLS()
}


const handleDelete = ( id)=>{
  const confirmDelete = window.confirm("Are you sure you want to delete this todo?");
  if (confirmDelete) {
    setTodos(todos.filter(todo => todo.id !== id));
    saveToLS()
  }
}

const handleAdd = () => {
  if (editId) {
    // update todo
    setTodos(todos.map(item =>
      item.id === editId ? { ...item, todo } : item
   
    ))
    setEditId(null)
  } else {
    // add new todo
    setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }])
  }
  setTodo("")
  saveToLS()
}


const handleChange = (e)=>{

setTodo(e.target.value)
}


 const handleCheckbox = (e) => {
  
  
let id =  e.target.name;

let index =  todos.findIndex(item=>{
  return item.id === id;
  
})

let newTodos = [...todos];
newTodos[index].isCompleted = !newTodos[index].isCompleted;
setTodos(newTodos)
  saveToLS()
 }
 


  return (
    <>
    <Navbar/>
      <div className=" mx-3 md:container md:mx-auto my-5 rounded-xl p-5 bg-blue-700 min-h-[80vh] md:w-1/2">
      <h1 className='font-bold text-center text-xl'>iTask - Manage your Tasks</h1>
          <div className="addTodo my-5 flex flex-col gap-4">
          <h2 className='text-lg font-bold '>Add a Todo</h2>
            <input  onChange={handleChange} value={todo} type="text" className='rounded-md w-full px-5 py-2' />
            <button onClick={handleAdd} disabled={todo.length<=1} className='bg-blue-500 disabled:bg-blue-400 hover:bg-blue-950 py-1 p-2 text-sm font-bold rounded-md text-white '>Save</button>
          </div>
          <input className='my-4' onChange={toggleFinsished} type="checkbox" checked={showFinished} /> Show Finished Todos
            <h2 className='text-lg font-bold'>Your Todo</h2>
             <div className="todos">
              {todos.length===0 && <div className='m-5'>No Todos to Display</div>}
        {todos.map((item) => {
          return(showFinished || !item.isCompleted) && <div key={item.id} className="todo flex md:w-1/2 justify-between my-3">
            <div className='flex gap-5 '>

            <input name={item.id} onChange={handleCheckbox} type="checkbox" checked={item.isCompleted}id="" />
            <div className={item.isCompleted ? "line-through" : ""}>{item.todo}</div>
            </div>
            <div className="buttons flex h-full">
              <button onClick={()=>handleEdit(item.id)} className='bg-blue-900 hover:bg-blue-950  py-1 p-2 text-sm font-bold rounded-md text-white m-1'><FaEdit /></button>
              <button onClick={()=>handleDelete(item.id)} className='bg-blue-900 hover:bg-blue-950 py-1 p-2 text-sm font-bold rounded-md text-white m-1'><MdDeleteSweep /></button>
            </div>
          </div>
        })}
       </div>

      </div>
      <Footer/>
    </>
  )
}

export default App
