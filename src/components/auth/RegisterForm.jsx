import { Alert, Button, Form, Spinner } from "react-bootstrap";
import "../../style/AuthForm.css";
import { useState } from "react";

function RegisterForm({ handleRegister, loading, error }) {
    const [form, setForm] = useState({ name: "", email: "", password: "" })

    const handleChange = (event) => {
        const { name, value } = event.target;
        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    };
    function handleSubmit(e) {
        e.preventDefault()
        handleRegister(form)
    }
    return (
        <Form className="login-form" onSubmit={handleSubmit}>
            {error && <Alert variant="danger">{error}</Alert>}
            <Form.Group className="mb-3" controlId="name">
                <Form.Label>Name</Form.Label>
                <Form.Control
                    type="text"
                    name="name"
                    placeholder="Enter name"
                    value={form.name}
                    onChange={handleChange}
                    required
                />
            </Form.Group>

            <Form.Group className="mb-3" controlId="email">
                <Form.Label>Email address</Form.Label>
                <Form.Control
                    type="email"
                    name="email"
                    placeholder="Enter email"
                    value={form.email}
                    onChange={handleChange}
                    required
                />
            </Form.Group>

            <Form.Group className="mb-3" controlId="password">
                <Form.Label>Password</Form.Label>
                <Form.Control
                    type="password"
                    name="password"
                    placeholder="Enter password"
                    value={form.password}
                    onChange={handleChange}
                    required
                />
            </Form.Group>

            <Button className="login-btn w-100" type="submit" disabled={loading ? true : false}>
                {loading ? (
                    <>
                        <Spinner
                            animation="border"
                            size="sm"
                            className="me-2"
                        />
                        Logging in...
                    </>
                ) : (
                    "Login"
                )}
            </Button>
        </Form>
    );
}

export default RegisterForm;