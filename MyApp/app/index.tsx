import 'bootstrap/dist/css/bootstrap.css';
import { Link as NavLink } from 'expo-router';
import React, { useEffect, useState } from "react";
import { Text, TextInput, View } from "react-native";
import Clock from "./src/Clock";

export default function Index() {

  const [tasks, setTasks] = useState([
    'Buy groceries',
    'Walk the dog',
    'Finish React Native project'
  ]);

  const [input, setInput] = useState('');

        const time = useTime();
  const [color, setColor] = useState('lightcoral');

  function addTask() {
    if (!input.trim()) return;
    setTasks([...tasks, input]);
    setInput('');
  }


  function useTime() {
    const [time, setTime] = useState(() => new Date());
    useEffect(() => {
      const id = setInterval(() => {
        setTime(new Date());
      }, 1000);
      return () => clearInterval(id);
    }, []);
    return time;
  }

  return (
    <>
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text>Edit app/index.tsx to edit this screen.</Text>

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
        <div>
          <h1>Counters that updates separately</h1>
        </div>
        <div>

        </div>

      </View>



    <div>
      <p>
        Pick a color:{' '}
        <select value={color} onChange={e => setColor(e.target.value)}>
          <option value="lightcoral">lightcoral</option>
          <option value="midnightblue">midnightblue</option>
          <option value="rebeccapurple">rebeccapurple</option>
        </select>
      </p>
      <Clock color={color} time={time.toLocaleTimeString()} />
    </div>
  

      <nav className="app-nav">

        <NavLink href="/pages/TodoList">Another Page</NavLink>
        <NavLink href="/pages/Notes">Notes</NavLink>
        <NavLink href="/pages/FirstElement">First Element</NavLink>
        <NavLink href="/pages/Profile">Profile</NavLink>
        <NavLink href="/pages/Gallery">Gallery</NavLink>
        <NavLink href="/pages/ButtonElement">Button Element</NavLink>
        <NavLink href="/pages/Toolbar">Toolbar</NavLink>
        <NavLink href="/pages/Scoreboard">Scoreboard</NavLink>
        <NavLink href="/pages/List">List</NavLink>
        <NavLink href="/pages/ShapeEditor">Shape Editor</NavLink>
        <NavLink href="/pages/CounterList">Counter List</NavLink>
        <NavLink href="/pages/ListSculptors">List Sculptors</NavLink>


      </nav>

    </>

  );
}
