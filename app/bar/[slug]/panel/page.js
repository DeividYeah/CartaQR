import { getBar } from "@/lib/db";
import PanelBar from "@/components/PanelBar";

// El panel es la única parte interactiva: el servidor le pasa la carta inicial
export default async function Panel({ params }) {
  const { slug } = await params;
  const bar = await getBar(slug);

  return <PanelBar slug={slug} platosIniciales={bar.platos} />;
}
