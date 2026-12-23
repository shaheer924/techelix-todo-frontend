import { useDraggable } from "@dnd-kit/core";
import { Card } from "react-bootstrap";

function DraggableTask({ task }) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        isDragging
    } = useDraggable({
        id: task._id
    });

    const style = {
        transform: transform
            ? `translate3d(${transform.x}px, ${transform.y}px, 0)`
            : undefined,
        position: "relative",
        zIndex: isDragging ? 100 : 1
    };

    return (
        <div ref={setNodeRef} style={style}>
            <Card className={`kanban-card ${isDragging ? "dragging" : ""}`}>
                <Card.Body>
                    <div className="d-flex align-items-center gap-2 mb-3">
                        <button
                            type="button"
                            className="drag-handle"
                            aria-label={`Drag ${task.title}`}
                            {...listeners}
                            {...attributes}
                        >
                            <i className="bi bi-grip-vertical" />
                        </button>

                        <span className={
                            task.isCompleted
                                ? "text-decoration-line-through text-muted"
                                : "fw-medium"
                        }>
                            {task.title}
                        </span>
                    </div>

                    <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">

                        <span className={`category-badge ${task.category.toLowerCase()}`}>
                            {task.category}
                        </span>

                        <small className="text-muted">
                            <i className="bi bi-calendar3 me-2" />

                            {task.dueDate
                                ? new Date(task.dueDate).toLocaleDateString("en-GB")
                                : "No due date"}
                        </small>

                    </div>
                </Card.Body>
            </Card>
        </div>
    );
}

export default DraggableTask;