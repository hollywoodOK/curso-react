import { useState } from "react";
import { Alert, Button, Form } from "react-bootstrap";
import { Helmet } from "react-helmet-async";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";

function getAuthErrorMessage(authError) {
  if (["auth/invalid-credential", "auth/wrong-password", "auth/user-not-found"].includes(authError?.code)) {
    return "El correo o la contraseña no son correctos. Verifica tus datos e inténtalo nuevamente.";
  }

  if (authError?.code === "auth/invalid-email") {
    return "Ingresa un correo electrónico válido.";
  }

  return "No se pudo completar la autenticación. Inténtalo nuevamente.";
}

function AuthPage({ mode }) {
  const isRegister = mode === "register";
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      if (isRegister) {
        await register(email, password);
      } else {
        await login(email, password);
      }
      navigate(location.state?.from?.pathname || "/admin", { replace: true });
    } catch (authError) {
      setError(getAuthErrorMessage(authError));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="container page-content auth-page">
      <Helmet><title>{isRegister ? "Crear cuenta" : "Ingresar"} | T de Tienda</title></Helmet>
      <div className="section-heading">
        <p className="eyebrow">TU CUENTA</p>
        <h1>{isRegister ? "Crear cuenta" : "Ingresar"}</h1>
        <p>{isRegister ? "Regístrate con tu correo y una contraseña." : "Ingresa para gestionar el catálogo."}</p>
      </div>
      <Form className="auth-form" onSubmit={handleSubmit}>
        {error && <Alert variant="danger" role="alert">{error}</Alert>}
        <Form.Group className="mb-3" controlId="auth-email">
          <Form.Label>Correo electrónico</Form.Label>
          <Form.Control
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </Form.Group>
        <Form.Group className="mb-3" controlId="auth-password">
          <Form.Label>Contraseña</Form.Label>
          <Form.Control
            type="password"
            autoComplete={isRegister ? "new-password" : "current-password"}
            minLength={6}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
          {isRegister && <Form.Text>Debe tener al menos 6 caracteres.</Form.Text>}
        </Form.Group>
        <Button className="w-100" variant="primary" type="submit" disabled={submitting}>
          {submitting ? "Procesando..." : isRegister ? "Crear cuenta" : "Ingresar"}
        </Button>
        <p className="auth-switch">
          {isRegister ? "¿Ya tienes cuenta?" : "¿Aún no tienes cuenta?"}{" "}
          <Link to={isRegister ? "/login" : "/registro"}>
            {isRegister ? "Ingresar" : "Crear cuenta"}
          </Link>
        </p>
      </Form>
    </main>
  );
}

export default AuthPage;
