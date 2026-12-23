import { Container, Card } from "react-bootstrap";
import logo from "../assets/logo.jfif";
import RegisterForm from "../components/auth/RegisterForm";
import { Link, useNavigate } from "react-router-dom";
import useApi from "../hooks/useApi";
import { register } from "../services/authService";

function Register() {
    const navigate = useNavigate()
    const { request, loading, error } = useApi(register);
    const handleRegister = async (form) => {
        const response = await request(form)
        console.log(response)
        localStorage.setItem("token", response?.token);
        localStorage.setItem("user", JSON.stringify(response?.data))
        navigate("/login", { replace: true });
    }
    return (
        <Container fluid className="auth-page d-flex justify-content-center align-items-center min-vh-100">
            <Card className="register-card w-100 p-4">
                <img
                    src={logo}
                    alt="TODO"
                    className="login-logo mx-auto mb-4"
                    width="150"
                />

                <h3 className="text-center mb-2">
                    Create your account
                </h3>

                <p className="text-center text-muted mb-4">
                    Start organizing your tasks
                </p>
                <RegisterForm handleRegister={handleRegister} loading={loading} error={error} />

                <p className="text-center mt-3 mb-0">
                    Already have an account?{" "}
                    <Link to="/login" className="auth-link">
                        Login
                    </Link>
                </p>
            </Card>
        </Container>
    );
}

export default Register;