import { Container, Card } from "react-bootstrap";
import LoginForm from "../components/auth/LoginForm";
import logo from "../assets/logo.jfif";
import { Link, useNavigate } from "react-router-dom";
import useApi from "../hooks/useApi";
import { login } from "../services/authService";
import { useAuth } from "../context/AuthContext";

function Login() {

    let { login: loginContext } = useAuth()

    const navigate = useNavigate()
    const { request, loading, error } = useApi(login);
    const handleLogin = async (form) => {
        const response = await request(form)
        console.log(response)
        loginContext(response?.data, response?.token)

        navigate("/dashboard", { replace: true });
    }

    return (
        <Container
            fluid
            className="auth-page d-flex justify-content-center align-items-center min-vh-100"
        >
            <Card className="login-card w-100 p-4">
                <img
                    src={logo}
                    alt="TODO"
                    className="login-logo mx-auto mb-4"
                    width="150"
                />

                <h3 className="text-center mb-2">
                    Welcome back
                </h3>

                <p className="text-center text-muted mb-4">
                    Sign in to manage your tasks
                </p>
                <LoginForm handleLogin={handleLogin} loading={loading} error={error} />

                <p className="text-center mt-3 mb-0">
                    Don't have an account?{" "}
                    <Link to="/register" className="auth-link">
                        Register
                    </Link>
                </p>
                
            </Card>
        </Container>
    );
}

export default Login;