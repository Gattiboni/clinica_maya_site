import Image from "next/image";
import { CabecalhoSecao } from "@/components/ui/CabecalhoSecao";
import { Secao } from "@/components/ui/Secao";
import { MOV } from "@/lib/movimento";
import clinica1 from "@/public/fotos/clinica-1.jpg";
import clinica2 from "@/public/fotos/clinica-2.jpg";
import espaco4 from "@/public/fotos/espaco-4.jpg";
import espaco5 from "@/public/fotos/espaco-5.jpg";

const CLASSES_FOTO = `${MOV.zoomCapa} h-full w-full object-cover`;
const CLASSES_MASCARA = `${MOV.mascara} ${MOV.maskCima} ${MOV.hoverZoom} rounded-card`;

/**
 * §A Clínica 3 · Espaço. Grade do mock a partir de `lg` (4 unidades: a
 * primeira célula ocupa 2 colunas de altura, a última 2 de largura; células
 * de 300×260). Abaixo, 2 colunas com proporção fixa por célula: a primeira e
 * a última em 16/10 na largura toda, os dois detalhes quadrados lado a lado.
 *
 * Revisão v2: a terceira foto da copy passa a ser o consultório médico
 * (`consultorio-1.jpg`) e a quarta, a sala de saúde capilar
 * (`consultorio-2.jpg`, provisória); fachada e recepção continuam. As
 * células seguem as do lote anterior: a foto que era a sala de espera
 * (célula grande) dá lugar à sala de saúde capilar.
 *
 * Revisão v3, lote A (copy v1.4.0): a célula grande passa a `espaco-4.jpg`
 * e a do consultório médico (mesa com computador) passa a `espaco-5.jpg`;
 * recepção e fachada continuam. Mesma grade.
 *
 * Revisão 4 (copy v1.4.3, print da gestora): `espaco-5.jpg` e `espaco-4.jpg`
 * trocam de célula (grande à esquerda ↔ pequena da direita). Cada foto leva
 * o próprio `alt` e o próprio `object-position`; `sizes` e layout ficam na célula.
 *
 * Fase 4: cada foto fica numa máscara (a célula da grade) que abre de baixo
 * para cima em sequência de 80ms; hover: zoom 1,04 dentro da máscara.
 */
export function Espaco() {
  return (
    <Secao fundo="bege">
      <div className="mx-auto mb-10 w-fit lg:mx-0">
        <CabecalhoSecao
          titulo="O nosso espaço"
          lead="Um ambiente pensado para você se sentir em casa, em Antônio Carlos/SC."
          className={MOV.reveal}
        />
      </div>
      <div
        className={`${MOV.stagger} ${MOV.stagger80} grid grid-cols-2 gap-4 lg:grid-cols-[2fr_1fr_1fr] lg:gap-5`}
      >
        <div
          className={`${CLASSES_MASCARA} col-span-2 aspect-[16/10] lg:col-span-1 lg:row-span-2 lg:aspect-auto`}
        >
          <Image
            src={espaco5}
            alt="Sala de atendimento da Clínica Maya, com mesa e poltronas"
            sizes="(min-width: 1024px) 50vw, 100vw"
            className={`${CLASSES_FOTO} object-[55%_50%]`}
          />
        </div>
        <div className={`${CLASSES_MASCARA} aspect-square lg:aspect-[300/260]`}>
          <Image
            src={clinica2}
            alt="Detalhe da recepção"
            sizes="(min-width: 1024px) 25vw, 50vw"
            className={`${CLASSES_FOTO} object-[50%_60%]`}
          />
        </div>
        <div className={`${CLASSES_MASCARA} aspect-square lg:aspect-[300/260]`}>
          <Image
            src={espaco4}
            alt="Sala de atendimento da Clínica Maya, com sofá e poltrona"
            sizes="(min-width: 1024px) 25vw, 50vw"
            className={`${CLASSES_FOTO} object-[50%_60%]`}
          />
        </div>
        <div className={`${CLASSES_MASCARA} col-span-2 aspect-[16/10] lg:aspect-[31/13]`}>
          <Image
            src={clinica1}
            alt="Fachada da Clínica Maya"
            sizes="(min-width: 1024px) 50vw, 100vw"
            className={`${CLASSES_FOTO} object-[50%_40%]`}
          />
        </div>
      </div>
    </Secao>
  );
}
