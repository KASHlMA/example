
import { Container, Row, Col } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";

function Home () {
    const navigate = useNavigate();

    const goToLogin = () => {
        navigate("/login");
    }

    return (
        <div>
            <h1>Home</h1>
            <p>Sistema de gestión de usuarios con FakeStore API</p>
            <Button type="primary" text="Iniciar Sesión" action={goToLogin} />
        </div>
    );
}

export default Home;
