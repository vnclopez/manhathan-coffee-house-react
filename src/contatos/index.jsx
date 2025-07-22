import estilos from "./Contatos.module.css";

export default function Contatos() {
    return (
        <section className={estilos.secao_contatos} id="contatos">

            <h2 className="caixa-marrom">Contatos & Endereço</h2>

            <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3677.4469148653716!2d-43.32221792466051!3d-22.82294923488021!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x997b462bb5da1f%3A0xb81bcd94a6543688!2sAv.%20Ayrton%20Senna%2C%203000%20-%20Barra%20da%20Tijuca%2C%20Rio%20de%20Janeiro%20-%20RJ%2C%2022775-003!5e0!3m2!1spt-BR!2sbr!4v1722522577635!5m2!1spt-BR!2sbr"
                allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade">
            </iframe>

            <div className="caixa-marrom">
                <p>Telefone & Whatsapp: (21) 99999-5555</p>

                <p>E-mail: contato@manhattan.com.br</p>

                <p>Endereço: Av Ayrton Senna, 3000 - Barra da Tijuca - Rio de Janeiro</p>
            </div>

        </section>
    );
}