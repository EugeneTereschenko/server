import 'bootstrap/dist/css/bootstrap.css';
import { useState } from "react";
import { Text, TextInput, View } from "react-native";

export default function TodoList() {

      const [tasks, setTasks] = useState([
        'Buy groceries',
        'Walk the dog',
        'Finish React Native project'
      ]);
    
      const [input, setInput] = useState('');
    
      function addTask() {
        if (!input.trim()) return;
        setTasks([...tasks, input]);
        setInput('');
      }
    
      return (

        <div className="todo-app">
                <h1>My To-Do List</h1>
                <div className="todo-input-row">
                  <TextInput
                    value={input}
                    onChangeText={setInput}
                    placeholder="Add a task..."
                  />
        
                  <button onClick={addTask}>Add Task</button>
                </div>
        
                <div className="container">
                  {tasks.map((task, i) => (
                    <View key={i}>
        
                    <div className="row">
                        <div className="col-md-2" style={{ width: 200 }}><Text>{task}</Text></div>
                        <div className="col-md-1">
                        <button onClick={() => setTasks(tasks.filter((_, index) => index !== i))}>
                          Delete
                        </button>
                        </div>
                    </div>
        
        
                    </View>
                  ))}
        
        
              </div>
        </div>
      )
}