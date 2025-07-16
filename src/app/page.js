import estilos from "./page.module.css";
import Topo from "@/topo";
import Banner from "@/banner";
import Informacoes from "@/informacoes";
import Contatos from "@/contatos";
import Horarios from "@/horarios";
import Rodape from "@/rodape";

export default function Home() {
  return (
    <div className={estilos.pagina}>
      <Topo />
      <Banner />
      <Informacoes />
      <Contatos />
      <Horarios />
      <Rodape />
    </div>
  );
}
