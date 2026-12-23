import { Navbar as BootstrapNavbar, Button, Dropdown } from "react-bootstrap";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Navbar({ onMenuClick }) {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login", { replace: true });
    };

    return (
        <BootstrapNavbar className="bg-white border-bottom px-4 py-3 justify-content-between">
            <BootstrapNavbar.Brand>
                <Button
                    variant="light"
                    className="d-lg-none me-2"
                    onClick={onMenuClick}
                    aria-label="Open menu"
                >
                    <i className="bi bi-list fs-4" />
                </Button>
            </BootstrapNavbar.Brand>

            <Dropdown align="end">
                <Dropdown.Toggle variant="light">
                    {user?.name || "User"}
                </Dropdown.Toggle>

                <Dropdown.Menu>
                    <Dropdown.Item onClick={handleLogout}>
                        <i className="bi bi-box-arrow-right me-2" />
                        Logout
                    </Dropdown.Item>
                </Dropdown.Menu>
            </Dropdown>
        </BootstrapNavbar>
    );
}

export default Navbar;