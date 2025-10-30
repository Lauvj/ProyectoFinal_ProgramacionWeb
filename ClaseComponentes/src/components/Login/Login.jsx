import './Login.css';
import { Link } from 'react-router'
import { useNavigate } from "react-router"
import { useState } from 'react';



function Login(props) {
    const navigate = useNavigate();
    const validateUser = () => {


        if (campo == "juan") {
            navigate("/dashboar", { state: { nombreUsuario: { campo } } })
        }
        else {
            alert("no acceso")
        }
    };
    const [campo, setCampo] = useState('');
    const [user, setUser] = useState({});
    const getUser = () => {
        fetch("http://localhost:3000/usuarios")
            .then((res) => setUser(res.json()))
            .catch((err) => console.log(err));

    }

    return (
        <>
            <div className='contenedor-login'>
                <h1>Banco</h1>
                <p> Bienvenido al banco</p>
                <input type="text"
                    value={campo}
                    onChange={(e) => setCampo(e.target.value)}
                    className='inputLogin' placeholder="Nombre de usuario" />

                <br />
                <input type="text" className='inputLogin' />
                <br />

                <Link to="/dashboar">al dashboar</Link>

                <button id='buttonStykes' onClick={validateUser}> Iniciar sesion
                </button>

            </div>
        </>
    );
}

export default Login;
