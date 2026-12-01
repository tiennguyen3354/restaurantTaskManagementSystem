import {useState , useEffect} from 'react';
import './App.css'

//   const taskArray = [
//   { id: 1, title: "Wash dishes", status: "Pending" },
//   { id: 2, title: "Clean tables", status: "Completed" },
//   { id: 3, title: "Restock napkins", status: "Pending" }
// ];

function Header() { 
  return ( 
    <header>
      <h1>Restaurant Task Manager</h1>
    </header> 
  );
}



function App() { 
  //useState hook to manage the state of tasks
  const [tasks, setTasks] = useState([]);
  const [taskID, setTaskID] = useState(""); 
  const [taskStatus, setTaskStatus] = useState(""); 
  const [taskName, setTaskName] = useState(""); 

  useEffect ( () => { 
    async function fetchTasks(){ 
      try { 
      const response = await fetch ('http://localhost:3000/api/tasks'); 
      const data = await response.json(); 
      setTasks(data); 
      } catch (error) { 
        console.log('something is wrong' , error );
      }

    }

    fetchTasks(); 
  
  }, []);

  function completeTask(id) { 
    setTasks((currentTasks) =>
    currentTasks.map((task) => {
    if (task.id === id) {
      return { ...task, status: "Completed" };
    }

    return task;
  })
); 
  }

  function TaskCard(props) {
  
        return (
          <div> 
            <h3>{props.title}</h3>
            <p>Status: {props.status}</p>
            <button onClick={() => completeTask(props.id)}>Complete {props.title} </button>
            <button onClick={() => deleteTask(props.id)}>Delete</button>
          </div>

        );
  }

  function handleSubmit(event) { 
    event.preventDefault() ; 
    console.log(`Task name:  ${taskName}  , Task ID: ${taskID}, Task Status: ${taskStatus}`); 
  }
  //this is the delete function 
  async function deleteTask(id)  { 
    //test errors 
    console.log(`the id that just got clicked ${id}`)
    //end of tests
    //code goes here
    try { 
      const response = await fetch( 
        `http://localhost:3000/api/tasks/${id}`, 
        { 
          method: "DELETE"
        }
      );  //fetch method 
      if (!response.ok) { 
          throw new Error( " Failed to delete task"); 
      }
      setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id)); 

    } //end of try 
    //catch 
    catch (error) { 
      console.error(error); 
    }
    
  } 
  //end of delete function 

  //when we go home, i will ask more about how the inside of this function work
  //i can understand it but i need a deeper understanding. 
  async function addTask( event ) { 
    event.preventDefault(); 
    //id,title, description, category, priority, status, assignedTo, dueDate
    const newTask = { 
      id: parseInt(taskID), 
      title: taskName, 
      description: "none", 
      category: "none", 
      priority: "none", 
      assignedTo: "none", 
      dueDate: "none", 
      status: taskStatus
    }
    try { 

    const response = await fetch('http://localhost:3000/api/tasks', { 
      method: 'POST', 
      headers: { 
        'Content-Type': 'application/json'
      }, 
      body: JSON.stringify(newTask)
    })
    const savedTask = await response.json(); 
    console.log(savedTask)
    
    setTasks ( (currentTasks) => [ ...currentTasks, savedTask])
  } catch (error) { 
    console.log("couldnt add tasks to the server", error)
  }

  }


    return (
        <div>
            <Header />
            <h2> Today's tasks</h2>
            <div> 
              {tasks.map((task) => {
                return (
                  
                    <TaskCard  
                      key={task.id}
                      title={task.title} 
                      status={task.status} 
                      id={task.id}
                    />
                   
                );
              })}
              <form onSubmit={addTask}>
                <input 
                  value={taskName} 
                  onChange={(event)=> setTaskName(event.target.value)}
                  placeholder='Enter a task name'
                />
                 <input 
                  value={taskID} 
                  onChange={(event)=> setTaskID(event.target.value)}
                  placeholder='Enter a task ID'
                />
                 <input 
                  value={taskStatus} 
                  onChange={(event)=> setTaskStatus(event.target.value)}
                  placeholder='Enter a task status'
                />
                <button type='submit'> submit </button>
              </form>
            
            </div>
            
        </div>
    );
}



export default App
