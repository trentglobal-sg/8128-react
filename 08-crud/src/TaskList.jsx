import { useState } from "react"
import Task from "./Task";
import EditTask from "./EditTask";

export default function TaskList() {

    const [newTaskDescription, setTaskDescription] = useState("");
    const [newTaskUrgency, setTaskUrgency] = useState("low");

    // keep track of which task and its id that is being edited
    const [taskIdBeingEdited, setTaskIdBeingEdited] = useState(null);

    // state for editing task
    const [editedTaskDescription, setEditedTaskDescription] = useState("");
    const [editedTaskUgrency, setEditedTaskUrgency] = useState("");
    const [editedDone, setEditedDone] = useState(false)

    const [tasks, setTasks] = useState([
        {
            id: 1,
            description: "Walk the dog",
            urgency: "high",
            done: false
        },
        {
            id: 2,
            description: "Clean the car",
            urgency: "high",
            done: true
        },
        {
            id: 3,
            description: "Mop the floor",
            urgency: "medium",
            done: false
        }
    ]);

    const deleteTask = (idToDelete) => {
        // const modified = tasks.filter( t => t.id !== idToDelete);
        // setTasks(modified);

        // const indexToDelete = tasks.findIndex(t => t.id === idToDelete);
        // const modified = tasks.toSpliced(indexToDelete, 1);
        // setTasks(modified);

        const indexToDelete = tasks.findIndex(t => t.id === idToDelete);
        // slice will omit the last index
        const left = tasks.slice(0, indexToDelete);
        const right = tasks.slice(indexToDelete + 1);
        const modified = [...left, ...right];
        setTasks(modified);
    }

    const beginUpdateTask = (taskIdToUpdate) => {
        const taskBeingEdited = tasks.find(t => t.id === taskIdToUpdate)
        setTaskIdBeingEdited(taskIdToUpdate)
        setEditedDone(taskBeingEdited.done);
        setEditedTaskDescription(taskBeingEdited.description);
        setEditedTaskUrgency(taskBeingEdited.urgency);
    }

    const finalizeUpdateTask = () => {
        const updatedTask = {
            id: taskIdBeingEdited,
            description: editedTaskDescription,
            urgency: editedTaskUgrency,
            done: editedDone
        }
        const modified = tasks.map( t => t.id !== taskIdBeingEdited ? t : updatedTask);
        setTasks(modified);
        setTaskIdBeingEdited(null); // indicate that we are finished with editing the taks
    }

    return <div>
        <h1>Add Task</h1>
        <div>
            <label>Description</label>
            <input type="text" className="form-control mt-2 mb-2"
                value={newTaskDescription}
                onChange={e => setTaskDescription(e.target.value)}
            />
        </div>
        <div>
            <label>Urgency</label>
            <select className="form-control mt-2 mb-2"
                value={newTaskUrgency}
                onChange={e => setTaskUrgency(e.target.value)}
            >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
            </select>
        </div>
        <button className="btn btn-primary mt-2 mb-2" onClick={() => {
            const newTask = {
                id: Math.random() * 10000 + 1,
                description: newTaskDescription,
                urgency: newTaskUrgency
            }

            const modified = [...tasks, newTask];
            setTasks(modified);
            setTaskDescription("");
            setTaskUrgency("low");

        }}>Add Task</button>

        <hr />
        <h1>Task List</h1>
        <div>

            {
                tasks.map(t => t.id !== taskIdBeingEdited ? <Task
                    key={t.id}
                    task={t}
                    deleteTask={deleteTask}
                    beginUpdateTask={beginUpdateTask}
                /> : <EditTask key={t.id}
                    task={t}
                    editedTaskDescription={editedTaskDescription}
                    setEditedTaskDescription={setEditedTaskDescription}
                    editedTaskUgrency={editedTaskUgrency}
                    setEditedTaskUrgency={setEditedTaskUrgency}
                    editedDone={editedDone}
                    setEditedDone={setEditedDone}
                    finalizeUpdateTask={finalizeUpdateTask}

                />
                )
            }



        </div>
    </div>
}