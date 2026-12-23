import { DndContext } from "@dnd-kit/core";
import { Row, Col } from "react-bootstrap";
import TaskColumn from "./TaskColumn";

function TaskBoard({ tasks, onStatusChange }) {

    const handleDragEnd = ({ active, over }) => {
        if (!over) return;

        const task = tasks.find(dt => dt._id === active.id);

        if (!task) return;

        const isCompleted = over.id === "completed";

        if (task.isCompleted !== isCompleted) {
            onStatusChange(active.id, isCompleted);
        }
    };

    return (
        <DndContext onDragEnd={handleDragEnd}>
            <Row className="g-3">
                <Col xs={12} md={6}>
                    <TaskColumn
                        id="pending"
                        title="Pending"
                        tasks={tasks.filter(task => !task.isCompleted)}
                    />
                </Col>

                <Col xs={12} md={6}>
                    <TaskColumn
                        id="completed"
                        title="Completed"
                        tasks={tasks.filter(task => task.isCompleted)}
                    />
                </Col>
            </Row>
        </DndContext>
    );
}

export default TaskBoard;