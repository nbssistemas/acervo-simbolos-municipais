# Acervo de Símbolos Municipais

Brasões e bandeiras de municípios brasileiros, organizados em um só lugar e com referência às fontes oficiais sempre que elas existirem.

🔎 **Navegue pelo acervo:** https://nbssistemas.github.io/acervo-simbolos-municipais

---

> [!IMPORTANT]
> **Este é um acervo de referência, sem vínculo com nenhum órgão público.**
>
> - Os símbolos aqui reunidos **pertencem aos respectivos municípios**, que os instituíram por lei. Este projeto **não reivindica autoria nem propriedade** sobre eles.
> - O acervo **não é oficial** e **não tem vínculo, parceria ou endosso** de nenhum município, prefeitura ou câmara municipal.
> - A presença de um símbolo aqui **não autoriza seu uso**. Antes de usar qualquer símbolo, consulte a legislação do município correspondente, que pode impor regras ou exigir autorização.
> - É vedado utilizar estes símbolos para se passar por órgão público ou induzir terceiros a erro.

## Objetivo

Facilitar a consulta aos símbolos municipais brasileiros, que hoje estão espalhados por sites de prefeituras, leis municipais e outras fontes, muitas vezes em baixa resolução ou em versões divergentes.

## Estrutura do repositório

```
simbolos/
└── <UF>/
    └── <codigo-ibge>-<nome-do-municipio>/
        ├── brasao.svg                     (versão principal, colorida)
        ├── brasao-preto-e-branco.svg      (variações, quando existirem)
        ├── bandeira.svg                   (quando disponível)
        └── meta.json
```

Exemplo: `simbolos/SP/3548906-sao-carlos/brasao.svg`

O código IBGE de 7 dígitos garante um identificador único mesmo para municípios com nomes iguais em estados diferentes.

### Metadados (`meta.json`)

Cada município tem um arquivo de metadados com a origem de cada símbolo:

```json
{
  "municipio": "São Carlos",
  "uf": "SP",
  "codigo_ibge": "3548906",
  "simbolos": {
    "brasao": {
      "arquivo": "brasao.svg",
      "rotulo": "Colorido",
      "variacoes": [
        { "nome": "Preto e branco", "arquivo": "brasao-preto-e-branco.svg", "gerada": false }
      ],
      "instituido_por": "Lei Municipal nº ...",
      "fonte_oficial": "https://...",
      "vetorizacao": {
        "autor": "NBS Sistemas",
        "licenca": null,
        "origem": null
      },
      "observacao": null,
      "atualizado_em": "2026-11-12"
    }
  }
}
```

- **`arquivo`** e **`rotulo`**: a versão principal do símbolo, normalmente a colorida.
- **`variacoes`**: outras versões do mesmo símbolo, como a versão em preto e branco. `gerada: true` indica uma versão criada a partir da colorida, não publicada pelo município.
- **`observacao`**: avisos sobre o arquivo, como vetorização automática ou imagem rasterizada aguardando vetorização.
- **`instituido_por`**: a lei ou ato que criou o símbolo, quando conhecido.
- **`fonte_oficial`**: link para o site oficial do município ou para a lei onde o símbolo aparece.
- **`vetorizacao`**: quem produziu o arquivo vetorial. Quando o vetor vier de terceiros (por exemplo, do Wikimedia Commons), este campo traz o autor, a licença original e o link de origem, e essa licença deve ser respeitada.

## Critérios do acervo

- A versão principal de cada símbolo é reproduzida **fiel à versão oficial**, sem estilização nem alteração de cores ou proporções.
- **Variações** oficiais (como preto e branco) são preferidas. Quando o município não publica uma versão em preto e branco, o acervo pode trazer uma **versão gerada** a partir da colorida, marcada com `"gerada": true` no `meta.json` e identificada no site. Outras adaptações, como versões recoloridas, não são publicadas.
- Sempre que existir, a **fonte oficial** é referenciada.
- Em caso de divergência entre versões, prevalece a versão descrita na legislação municipal.

## Correções e pedidos de remoção

Encontrou um símbolo incorreto, desatualizado ou com fonte errada? Representa um município e deseja que um símbolo seja ajustado ou removido?

- Abra uma **[issue](https://github.com/nbssistemas/acervo-simbolos-municipais/issues/new)** descrevendo o município e o problema, com a referência à fonte oficial se possível.
- Ou entre em contato pelo e-mail **suporte@nbsnet.com.br**.

**Pedidos de remoção feitos por representantes dos municípios são atendidos com prioridade.**

## Licença

- **Símbolos municipais** (arquivos em `simbolos/`): pertencem aos respectivos municípios. **Nenhuma licença é concedida por este repositório** sobre os símbolos em si. Vetores de terceiros mantêm a licença indicada no respectivo `meta.json`.
- **Código do site** (GitHub Pages): licenciado sob a [Licença MIT](LICENSE).

## Mantenedor

Mantido por [NBS Sistemas](https://www.nbsnet.com.br).
