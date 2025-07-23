import estilos from "./Horarios.module.css";
import Link from "next/link";
import Image from "next/image";
import seta from "/public/seta-para-cima.png";

export default function Horarios() {
    return (
        <section className={estilos.secao_horarios} id="horarios">
            <h2>HORÁRIOS DE FUNCIONAMENTO</h2>

            <ul className={estilos.lista_horarios}>
                <li>
                    <h3>SEGUNDA</h3>
                    <div className={estilos.linha}></div>
                    <span>FECHADO</span>
                </li>

                <li>
                    <h3>TERÇA</h3>
                    <div className={estilos.linha}></div>
                    <span>09:00 - 22:00</span>
                </li>

                <li>
                    <h3>QUARTA</h3>
                    <div className={estilos.linha}></div>
                    <span>09:00 - 22:00</span>
                </li>

                <li>
                    <h3>QUINTA</h3>
                    <div className={estilos.linha}></div>
                    <span>09:00 - 22:00</span>
                </li>

                <li>
                    <h3>SEXTA</h3>
                    <div className={estilos.linha}></div>
                    <span>09:00 - 22:00</span>
                </li>

                <li>
                    <h3>SÁBADO</h3>
                    <div className={estilos.linha}></div>
                    <span>09:00 - 22:00</span>
                </li>

                <li>
                    <h3>DOMINGO</h3>
                    <div className={estilos.linha}></div>
                    <span>12:00 - 22:00</span>
                </li>
            </ul>

            <Link href="#topo" className={estilos.seta}>
                <Image src={seta} alt="Seta para o topo da página" />
            </Link>
        </section>
    );
}