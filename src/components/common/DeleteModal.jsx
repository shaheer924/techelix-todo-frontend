import { Modal, Button, Spinner, Alert } from "react-bootstrap";

function DeleteModal({
    show,
    onHide,
    onConfirm,
    task,
    loading,
    error
}) {
    return (
        <Modal
            show={show}
            onHide={loading ? undefined : onHide}
            centered
            backdrop={loading ? "static" : true}
            keyboard={!loading}
        >
            <Modal.Header closeButton={!loading}>
                <Modal.Title>Delete Task</Modal.Title>
            </Modal.Header>

            <Modal.Body>
                {error && (
                    <Alert variant="danger">{error}</Alert>
                )}

                Are you sure you want to delete
                <strong> "{task?.title}"</strong>?

                <p className="text-muted mt-2 mb-0">
                    This action cannot be undone.
                </p>
            </Modal.Body>

            <Modal.Footer>
                <Button
                    variant="outline-secondary"
                    onClick={onHide}
                    disabled={loading}
                >
                    Cancel
                </Button>

                <Button
                    variant="danger"
                    onClick={onConfirm}
                    disabled={loading}
                >
                    {loading ? (
                        <>
                            <Spinner size="sm" className="me-2" />
                            Deleting...
                        </>
                    ) : (
                        "Delete Task"
                    )}
                </Button>
            </Modal.Footer>
        </Modal>
    );
}

export default DeleteModal;