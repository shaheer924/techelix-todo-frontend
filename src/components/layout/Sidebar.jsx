import { Nav, Offcanvas } from "react-bootstrap";
import { NavLink } from "react-router-dom";
import "../../style/sidebar.css"
import logo from "../../assets/logo.jfif";

function Sidebar({ show, onHide }) {
    return (
        <Offcanvas
            show={show}
            onHide={onHide}
            responsive="lg"
            placement="start"
            className="sidebar"
        >
            <Offcanvas.Header closeButton>
                <Offcanvas.Title>Menu</Offcanvas.Title>
            </Offcanvas.Header>

            <Offcanvas.Body className="d-flex flex-column p-3">
                <img
                    src={logo}
                    alt="TODO"
                    width={140}
                    className="mx-auto my-4"
                    style={{ mixBlendMode: "multiply" }}
                />

                <Nav className="flex-column gap-2">
                    <Nav.Link
                        as={NavLink}
                        to="/dashboard"
                        onClick={onHide}
                    >
                        <i className="bi bi-grid me-2" />
                        Dashboard
                    </Nav.Link>

                    <Nav.Link
                        as={NavLink}
                        to="/task"
                        onClick={onHide}
                    >
                        <i className="bi bi-person me-2" />
                        Task
                    </Nav.Link>
                </Nav>
            </Offcanvas.Body>
        </Offcanvas>
    );
}

export default Sidebar;