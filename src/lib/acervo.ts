// Lê os símbolos de /simbolos/<UF>/<codigo-ibge>-<nome>/ em tempo de build.

type Vetorizacao = { autor?: string | null; licenca?: string | null; origem?: string | null };

type Variacao = { nome: string; arquivo: string; gerada?: boolean };

type SimboloMeta = {
  arquivo: string;
  rotulo?: string | null;
  variacoes?: Variacao[] | null;
  observacao?: string | null;
  instituido_por?: string | null;
  fonte_oficial?: string | null;
  vetorizacao?: Vetorizacao | null;
  atualizado_em?: string | null;
};

type Meta = {
  municipio: string;
  uf: string;
  codigo_ibge: string;
  simbolos: Record<string, SimboloMeta>;
};

export type Simbolo = SimboloMeta & {
  tipo: string;
  url: string;
  arquivos: (Variacao & { url: string })[];
};

export type Municipio = {
  slug: string;
  municipio: string;
  uf: string;
  codigo_ibge: string;
  atualizado_em: string;
  simbolos: Simbolo[];
};

const metas = import.meta.glob<Meta>('/simbolos/*/*/meta.json', { eager: true, import: 'default' });
const arquivos = import.meta.glob<string>('/simbolos/*/*/*.{svg,png}', {
  eager: true,
  query: '?url',
  import: 'default',
});

const ORDEM = ['brasao', 'bandeira'];

export const NOMES_TIPO: Record<string, string> = { brasao: 'Brasão', bandeira: 'Bandeira' };

export const municipios: Municipio[] = Object.entries(metas)
  .map(([caminho, meta]) => {
    const pasta = caminho.replace(/\/meta\.json$/, '');
    const simbolos = Object.entries(meta.simbolos ?? {})
      .map(([tipo, s]) => ({
        ...s,
        tipo,
        url: arquivos[`${pasta}/${s.arquivo}`],
        arquivos: [{ nome: s.rotulo ?? 'Principal', arquivo: s.arquivo }, ...(s.variacoes ?? [])]
          .map((v) => ({ ...v, url: arquivos[`${pasta}/${v.arquivo}`] }))
          .filter((v) => v.url),
      }))
      .filter((s) => s.url)
      .sort((a, b) => ORDEM.indexOf(a.tipo) - ORDEM.indexOf(b.tipo));
    return {
      slug: pasta.split('/').pop()!,
      municipio: meta.municipio,
      uf: meta.uf,
      codigo_ibge: meta.codigo_ibge,
      atualizado_em: simbolos.map((s) => s.atualizado_em ?? '').sort().pop() ?? '',
      simbolos,
    };
  })
  .filter((m) => m.simbolos.length > 0)
  // Atualizados recentemente primeiro; em caso de empate, ordem alfabética.
  .sort(
    (a, b) => b.atualizado_em.localeCompare(a.atualizado_em) || a.municipio.localeCompare(b.municipio, 'pt-BR'),
  );

export const ufs = [...new Set(municipios.map((m) => m.uf))].sort();

export const link = (caminho = '') =>
  `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${caminho.replace(/^\//, '')}`;
