import estilos from "./ContainerFrase.module.css";

export default function ContainerFrase(props) {
    return (
        <div className={estilos.container_frase}>
            <h3>{props.frase}</h3>
        </div>
    );
}