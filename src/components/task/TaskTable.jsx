import { Table, Badge, Button, Form } from "react-bootstrap";

function TaskTable({ tasks, onEdit, onDelete, deletingId, completeTaskLoading, onStatusChange }) {
    const statusColors = {
        Pending: "warning",
        Completed: "success",
        Overdue: "danger"
    };
    return (
        <Table responsive hover className="align-middle mb-0">
            <thead>
                <tr>
                    <th>Title</th>
                    <th>Category</th>
                    <th>Due Date</th>
                    <th>Status</th>
                    <th>Actions</th>
                </tr>
            </thead>

            <tbody>
                {tasks.map(task => (
                    <tr key={task._id}>
                        <td>
                            <div className="d-flex align-items-center gap-3">
                                <Form.Check
                                    type="checkbox"
                                    checked={task.isCompleted}
                                    disabled={completeTaskLoading}
                                    aria-label={`Complete ${task.title}`}
                                    onChange={(e) =>
                                        onStatusChange(task._id, e.target.checked)
                                    }
                                />

                                <span className={task.isCompleted
                                    ? "text-decoration-line-through text-muted"
                                    : ""
                                }>
                                    {task.title}
                                </span>
                            </div>
                        </td>

                        <td>{task.category}</td>
                        <td>
                            {task.dueDate
                                ? new Date(task.dueDate).toLocaleDateString("en-GB", {
                                    day: "numeric",
                                    month: "short",
                                    year: "numeric"
                                })
                                : "—"}
                        </td>
                        <td>
                            <Badge bg={statusColors[task.status] || "secondary"}>
                                {task.status}
                            </Badge>
                        </td>

                        <td>
                            <Button
                                variant="link"
                                className="text-secondary"
                                onClick={() => onEdit(task)}
                            >
                                <i className="bi bi-pencil" />
                            </Button>

                            <Button
                                variant="link"
                                className="text-danger"
                                disabled={deletingId !== null}
                                onClick={() => onDelete(task)}
                            >
                                <i className="bi bi-trash" />
                            </Button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </Table>
    );
}

export default TaskTable;