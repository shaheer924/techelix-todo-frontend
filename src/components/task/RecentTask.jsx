import { Card, Table, Badge } from "react-bootstrap";
import { Link } from "react-router-dom";

function RecentTasks({ tasks = [] }) {
    const statusColors = {
        Pending: "warning",
        Completed: "success",
        Overdue: "danger"
    };

    return (
        <Card className="stats-card">
            <Card.Body>
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h5 className="mb-0">Recent Tasks</h5>

                    <Link to="/task" className="view-tasks-link">
                        View All Tasks
                    </Link>
                </div>

                <Table responsive hover className="align-middle mb-0">
                    <thead>
                        <tr>
                            <th>Task Title</th>
                            <th>Category</th>
                            <th>Due Date</th>
                            <th>Status</th>
                        </tr>
                    </thead>

                    <tbody>
                        {tasks.length ? (
                            tasks.map((task) => (
                                <tr key={task._id}>
                                    <td>{task.title}</td>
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
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={4} className="text-center text-muted py-4">
                                    No tasks found
                                </td>
                            </tr>
                        )}
                    </tbody>
                </Table>
            </Card.Body>
        </Card>
    );
}

export default RecentTasks;