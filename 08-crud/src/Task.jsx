export default function Task({task, deleteTask, beginUpdateTask}) {
    return <div className="card mt-2 mb-2" style={{ width: "18rem" }} key={task.id}>
        <div className="card-body">
            <h5 className="card-title">{task.description}</h5>
            <ul>
                <li>Done: <input type="checkbox" checked={task.done} /></li>
                <li>Urgency: {task.urgency}</li>
            </ul>
            <button className="btn btn-primary"
                onClick={() => {
                    // keep track of this task as the one being edited
                    beginUpdateTask(task.id);
                }}

            >Update</button>
            <button className="ms-2 btn btn-danger" onClick={() => {
                deleteTask(task.id)
            }}>Delete</button>
        </div>
    </div>
}