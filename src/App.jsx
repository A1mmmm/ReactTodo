import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

// function UserCard(user) {
//   return (
//     <>
//       <div>Имя: {user.name} Возраст: {user.age} Номер: {user.number}</div>
//     </>
//   )
// }


// function Inp() {
//   const [count, setCount] = useState('');
//   const [text, setText] = useState('')

//   const foo = (e) => {
//     setText(e.target.value)
//     e.target.value.length > 5 ? setCount(e.target.value) : setCount('Текст слишком короткий')
//   }

//   const clear = () => {
//     setCount('')
//     setText('')
//   }

//   return (
//     <>
//       <input onChange={foo} value={text} type="text" />
//       <div>Счет: {count}</div>
//       <button onClick={clear}>Clear</button>
//     </>
//   )
// }


// function CallBackParent() {
//   const [sharedValue, setSharedValue] = useState('')

//   return (
//     <div>
//       <Child1 value={sharedValue} onChange={setSharedValue}/>
//       <Child2 value={sharedValue}/>
//     </div>
    
//   )
  
// }

// function Child1({value, onChange}) {
//   return (
//     <input type="text" value={value} onChange={(e) => {onChange(e.target.value)}} />
//   )
// }

// function Child2({value}) {
//   return <div>Name: {value}</div>
// }


// function List() {
//   const items = ['Яблоко', 'Банан', 'Вишня'];

//   return (
//     <ul>
//       {items.map((item, index) => <li key={index}>{item}{index}</li>)}
//     </ul>
//   );
// }



// function Todo() {
  

//   return (
//     <div>
//       <TodoInput task={task} setTask={setTask}/>
//       <Place />
//     </div>
//   )
// }

// function Place() {
//   return (
    
//   )
// }



// function TodoInput() {
//   const [task, setTask] = useState('')
//   const [list, setList] = useState([])

//   const clickFoo = () => {
//     task == '' ? alert('Введите текст') : setList([...list, task])
//   }

//   const onChangeFoo = (e) => {
//     setTask(e.target.value)
//   }

//   return (
//     <div>
//       <input type="text" value={task} onChange={onChangeFoo}></input>
//       <button onClick={clickFoo}>Add</button>
        
//       {list.map((word, key) => <div key={key}>{word}</div>)}

//     </div>
//   )
// }

// function App() {
//   return (  
//     <>
//     {/* <UserCard name ="alex" age = "13" number = "12342" /> */}
//     {/* <CallBackParent /> */}
//     {/* <List /> */}
//     {/* <Clicked /> */}


//     <TodoInput/>
//     </>
      
      
//   )
// }

// export default App;







function TodoItem({ item, onDelete, onToggle }) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      margin: '5px 0',
      textDecoration: item.completed ? 'line-through' : 'none',
      opacity: item.completed ? 0.6 : 1
    }}>
      <input
        type="checkbox"
        checked={item.completed}
        onChange={() => onToggle(item.id)}
      />
      <span>{item.text}</span>
      <button onClick={() => onDelete(item.id)}>Delete</button>
    </div>
  );
}

function TodoInput() {
  const [task, setTask] = useState('');
  const [list, setList] = useState([]);

  const clickFoo = () => {
    if (task == '') {
      alert('Введите текст');
      return;
    }

    const newTask = {
      id: Date.now(),
      text: task,
      completed: false
    };

    setList([...list, newTask]);
    setTask('');
  };

  const onChangeFoo = (e) => {
    setTask(e.target.value);
  };

  const deleteTask = (id) => {
    setList(list.filter(task => task.id !== id));
  };

  const toggleComplete = useCallback((id) => {
    console.log("start", list);
    setList(list.map((task) =>
      task.id === id
        ? {
            ...task,
            completed: !task.completed,
          }
        : task
    ));

    // list.map((task) =>
    //   <div>{task.id === id ? {...task, completed: !task.completed,} : task}</div>
    // )
    // console.log("end");
  }, []); 

  return (
    <div>
      <h2>ToDo</h2>
      <div>
        <input
          type="text"
          value={task}
          onChange={onChangeFoo}
        />
        <button onClick={clickFoo}>
          Add
        </button>
      </div>

      <div>
        {list.map((item) => (
          <TodoItem
            key={item.id}
            item={item}
            onDelete={deleteTask}
            onToggle={toggleComplete}
          />
        ))}
      </div>
    </div>
  );
}

function App() {
  return <TodoInput />;x
}

export default App;