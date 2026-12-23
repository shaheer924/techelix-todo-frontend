import { useDroppable } from "@dnd-kit/core";
import DraggableTask from "./DraggableTask";

function TaskColumn({ id, title, tasks }) {
    const { setNodeRef, isOver } = useDroppable({ id });

    return (
        <div
            ref={setNodeRef}
            className={`kanban-column ${id} ${isOver ? "drag-over" : ""}`}
        >
            <div className="kanban-header">
                <span className="status-dot" />

                <h5 className="mb-0">{title}</h5>

                <span className="task-count">
                    {tasks.length}
                </span>
            </div>

            {tasks.map(task => (
                <DraggableTask
                    key={task._id}
                    task={task}
                />
            ))}

            <div className="drop-placeholder">
                Drop task here
            </div>
        </div>
    );
}

export default TaskColumn;