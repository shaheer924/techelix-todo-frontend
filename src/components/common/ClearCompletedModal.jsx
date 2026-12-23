import { Modal, Button, Spinner } from "react-bootstrap";

function ClearCompletedModal({ show, onHide, onConfirm, loading }) {
    return (
        <Modal
            show={show}
            onHide={() => !loading && onHide()}
            backdrop={loading ? "static" : true}
            keyboard={!loading}
            centered
        >
            <Modal.Header closeButton={!loading}>
                <Modal.Title>Clear Completed Tasks</Modal.Title>
            </Modal.Header>

            <Modal.Body className="text-center py-4">
                <div className="clear-completed-icon mx-auto mb-3">
                    <i className="bi bi-trash3 fs-3" />
                </div>

                <h5>Clear all completed tasks?</h5>

                <p className="text-muted mb-0">
                    All completed tasks will be permanently deleted.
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
                            <Spinner
                                animation="border"
                                size="sm"
                                className="me-2"
                            />
                            Clearing...
                        </>
                    ) : (
                        "Clear Completed"
                    )}
                </Button>
            </Modal.Footer>
        </Modal>
    );
}

export default ClearCompletedModal;