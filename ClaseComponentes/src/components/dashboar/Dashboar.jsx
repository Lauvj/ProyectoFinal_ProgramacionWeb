import { defaultTypeResolver } from "graphql";
import { useLocation } from "react-router"




function Dashboar() {
    const location = useLocation();
    const { nombreUsuario } = location.state;
    return (
        <>
            <h1>Bienvenido {nombreUsuario.campo}</h1>

        </>
    );
}


export default Dashboar;