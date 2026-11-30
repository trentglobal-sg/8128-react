export default function EditTask({task, editedTaskDescription, setEditedTaskDescription, editedTaskUgrency, setEditedTaskUrgency, editedDone, setEditedDone, finalizeUpdateTask}) {
    return <div className="card mt-2 mb-2" style={{ width: "18rem" }} key={task.id}>
        <div className="card-body">
            <input type="text" value={editedTaskDescription} onChange={e=>setEditedTaskDescription(e.target.value)} />
            <ul>
                <li>Done: <input type="checkbox" checked={editedDone} onChange={e=>setEditedDone(e.target.checked)} /></li>
                <li>Urgency:
                    <select value={editedTaskUgrency} onChange={e=>setEditedTaskUrgency(e.target.value)}>
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                    </select>
                </li>
            </ul>
            <button className="btn btn-primary mt-2 mb-2"
                onClick={finalizeUpdateTask}
            >Update</button>
        </div>
    </div>
}