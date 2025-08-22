
import { Component } from 'react'
import './App.css'
import { TodoItem } from './components/TodoItem'

interface Todo {
  id: number
  content: string
  isDone: boolean
}

interface StateType {
  todos: Todo[]
  inputTodo: string
}


export default class App extends Component<Record<string, never>,StateType> {
  constructor(props: Record<string, never>){
    super(props)
    this.state = {
      todos: [
        {
            id: 1,
            content: "Công việc 1",
            isDone: true
          },
          {
            id: 2,
            content: "Công việc 2",
            isDone: false
          },
          {
            id: 3,
            content: "Công việc 3",
            isDone: true
          }
      ],
      inputTodo: ""
    }
  }

  render() {
    const {todos} = this.state;
    const handeleInputTodo = (e: React.ChangeEvent<HTMLInputElement>) => {
        this.setState({
          inputTodo: e.target.value
        })
    }
    const addTodo = () => {
      const newTodo: Todo = {
        id: todos.length,
        content: this.state.inputTodo,
        isDone: false
      }
      this.setState({
        todos: [...todos,newTodo]
      })
    }
    const deleteTodo = (id: number) => {
      this.setState({
        todos: todos.filter((todo) => todo.id !== id)
      })
    }
    const markAsDone = (id: number) => {
      const todo = todos.find((todo) => todo.id === id)
      if (todo !== undefined){
        if (todo.isDone){
        todo.isDone = false
      } else {
        todo.isDone = true
      } 
      } 
      this.setState({todos: todos})
    }
  return (
    <div className="container">
      <div className="header">
        <h1>📝 TodoList</h1>
        <p>Quản lý công việc hiệu quả</p>
      </div>

      <div className="input-section">
        <div className="input-group">
          <input
            type="text"
            className="task-input"
            placeholder="Nhập công việc cần làm..."
            onChange={handeleInputTodo}
          />
          <button className="add-btn" onClick={addTodo}>➕ Thêm</button>
        </div>
        <div className="error-message">
        </div>
      </div>
      {/* Dùng toán tử 3 ngôi kiểm tra mảng todos có phần tử nào k */}
      {todos.length === 0 ?       <div className="empty-state">
        <div className="empty-state-icon">📋</div>
        <div className="empty-state-text">Chưa có công việc nào</div>
        <div className="empty-state-subtext">
          Hãy thêm công việc đầu tiên của bạn!
        </div>
      </div> : <div className="todo-list">
        {todos.map((todo)=>{
          return <TodoItem key={todo.id} content={todo.content} isDone = {todo.isDone} handleDelete ={deleteTodo} id = {todo.id} handleToggle={markAsDone}></TodoItem>
        })}
          
      </div>}

      <div className="footer">
        <div className="task-counter">
          Đã hoàn thành: <span className="counter-number">{todos.filter((todo) => todo.isDone).length}</span> /
          <span className="counter-number">{todos.length}</span> công việc
        </div>
      </div>
    </div>
  )
  }
}

