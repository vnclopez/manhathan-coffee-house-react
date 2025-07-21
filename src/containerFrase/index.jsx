import estilos from "./ContainerFrase.module.css";

export default function ContainerFrase(props) {
    let imagemFrase;

    if (props.ordem === "1")
        imagemFrase = estilos.imagem_frase1;
    else
        imagemFrase = estilos.imagem_frase2;

    return (
        <div className={`${estilos.container_frase} ${imagemFrase}`}>
            <h3 className="fonte-fraunces">{props.frase}</h3>
        </div>
    );
}