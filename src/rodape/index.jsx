import estilos from "./Rodape.module.css";

export default function Rodape() {
    return (
        <footer className={estilos.rodape}>
            <p>© Manhattan - Coffee House - Todos os direitos reservados</p>

            <p>Desenvolvido por <span>Vinicius Lucio Lopes</span></p>
        </footer>
    );
}