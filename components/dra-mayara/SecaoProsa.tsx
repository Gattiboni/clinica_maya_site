import { Secao } from "@/components/ui/Secao";
import { MOV } from "@/lib/movimento";
import type { BlocoProsa } from "@/components/dra-mayara/conteudo";

type SecaoProsaProps = {
  bloco: BlocoProsa;
  fundo: "bege" | "creme";
};

/**
 * Seção de prosa da página da Dra. Mayara (Revisão v3, lote B): título e parágrafos com
 * `reveal`, na largura de prosa longa; o primeiro parágrafo em `lead`, os demais em corpo;
 * lista opcional (`itens`, Revisão 4) depois dos parágrafos.
 * Página de confiança, não de espetáculo. Mesmo padrão das seções que substitui (Sobre, Como
 * é a consulta).
 */
export function SecaoProsa({ bloco, fundo }: SecaoProsaProps) {
  return (
    <Secao fundo={fundo} className="flex flex-col items-center lg:items-start">
      <div
        className={`${MOV.revealStagger} flex flex-col items-center gap-5 text-center lg:items-start lg:text-left`}
      >
        <h2 className="text-h2 font-medium">{bloco.titulo}</h2>
        {bloco.paragrafos.map((paragrafo, indice) => (
          <p
            key={paragrafo}
            className={`max-w-prosa-longa ${indice === 0 ? "text-lead" : "text-corpo"}`}
          >
            {paragrafo}
          </p>
        ))}
        {bloco.itens && (
          // Lista com marcador no padrão de `OQueFazParte` (fundo claro). Alinhada à esquerda
          // também no mobile (lista centralizada lê mal, como em `Metodo`), com o bloco centrado
          // pelo `items-center` do pai. `-mt-3` encosta no parágrafo que a introduz (gap 20 → 8px):
          // parágrafo e lista leem como uma frase só.
          <ul className="-mt-3 flex max-w-prosa flex-col gap-2 text-left">
            {bloco.itens.map((item) => (
              <li key={item} className="flex items-start gap-3.5">
                <span
                  aria-hidden="true"
                  className="mt-2.5 size-2.5 shrink-0 rounded-full bg-marrom"
                />
                <span className="text-lead">{item}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Secao>
  );
}
