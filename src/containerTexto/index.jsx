import estilos from "./ContainerTexto.module.css";

export default function ContainerTexto(props) {
    return (
        <div className={estilos.container_texto}>
            <h2>{props.titulo}</h2>

            <p>{props.paragrafo}</p>
        </div>
    );
}