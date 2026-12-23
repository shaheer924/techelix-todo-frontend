import { useState } from "react";
import { Modal, Form, Button } from "react-bootstrap";

function TaskModal({ show, onHide, onExited, onSubmit, selectedTask, loading }) {
    const [form, setForm] = useState({
        title: selectedTask?.title || "",
        category: selectedTask?.category || "Personal",
        dueDate: selectedTask?.dueDate?.slice(0, 10) || ""
    });

    const handleChange = (event) => {
        const { name, value } = event.target;

        setForm(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        await onSubmit({
            ...form,
            title: form.title.trim()
        });
    };

    return (
        <Modal show={show} onHide={onHide} onExited={onExited} animation={true} centered>
            <Form onSubmit={handleSubmit}>
                <Modal.Header closeButton>
                    <Modal.Title>
                        {selectedTask ? "Edit Task" : "Add New Task"}
                    </Modal.Title>
                </Modal.Header>

                <Modal.Body>
                    <Form.Group className="mb-3">
                        <Form.Label>Task Title *</Form.Label>

                        <Form.Control
                            type="text"
                            name="title"
                            value={form.title}
                            onChange={handleChange}
                            placeholder="Enter task title"
                            required
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Category *</Form.Label>

                        <Form.Select
                            name="category"
                            value={form.category}
                            onChange={handleChange}
                            required
                        >
                            <option value="Personal">Personal</option>
                            <option value="Professional">
                                Professional
                            </option>
                        </Form.Select>
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Due Date (Optional)</Form.Label>

                        <Form.Control
                            type="date"
                            name="dueDate"
                            value={form.dueDate}
                            onChange={handleChange}
                            min={new Date().toLocaleDateString("en-CA")}
                        />
                    </Form.Group>
                </Modal.Body>

                <Modal.Footer>
                    <Button
                        type="button"
                        variant="outline-secondary"
                        onClick={onHide}
                    >
                        Cancel
                    </Button>

                    <Button
                        type="submit"
                        className="task-btn"
                        disabled={!form.title.trim() || loading}
                    >
                        {loading
                            ? "Saving..."
                            : selectedTask
                                ? "Update Task"
                                : "Add Task"}
                    </Button>
                </Modal.Footer>
            </Form>
        </Modal>
    );
}

export default TaskModal;