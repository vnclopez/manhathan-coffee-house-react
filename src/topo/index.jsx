import estilos from "./Topo.module.css";
import Image from "next/image";
import Link from "next/link";
import logo from "/public/logo.png";

export default function Topo() {
    return (
        <header className={estilos.topo} id="topo">
            <div className={estilos.container_conteudo}>
                <Image src={logo} alt="Logo da Manhathan coffee house" />

                <nav className={estilos.menu_navegacao}>
                    <ul>
                        <li>
                            <Link href="#informacoes">INFORMAÇÕES</Link>
                        </li>

                        <li>
                            <Link href="#contatos">CONTATOS</Link>
                        </li>

                        <li>
                            <Link href="#horarios">HORÁRIOS</Link>
                        </li>
                    </ul>
                </nav>

            </div>
        </header>
    );
}