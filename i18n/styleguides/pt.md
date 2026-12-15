# Guia de estilo de localização para português brasileiro (`pt` / `pt-BR`) — Frontier Treks

## 1. Variedade linguística e registro

- **Variedade:** Português brasileiro sóbrio, claro e de leitura confortável em todo o espaço lusófono (pan-lusófono), evitando gírias regionais marcadas (_a gente_, _bacana_, _legal_, _cara_, _trem_) e evitando também construções excessivamente restritas a Portugal (_autocarro_, _telemóvel_, _pequeno-almoço_, _vós_).
- **Tratamento:** Trato direto, acolhedor e respeitoso de **você / vocês** (_Conte à nossa equipe_, _Planeje sua viagem_, _seu grupo_), coerente em toda a interface, nos artigos editoriais e nas instruções para os PDFs.
- **Voz editorial:** Honesta, direta, prática e confiável — fiel ao estilo de guia de campo do escritório de Boudha, Katmandu. Sem hipérboles comerciais, sem promessas de cume ou garantias de resgate.

## 2. Terminologia de montanha e produto

| Inglês | Português (`pt` / `pt-BR`) | Notas |
| --- | --- | --- |
| Trekking | Trekking | Usar _trekking_ em rótulos e categorias; _trilha_, _caminhada_ ou _travessia_ em prosa quando natural. |
| Peak climbing | Escalada de picos | Padrão na navegação e descrições técnicas. |
| Expedition | Expedição | — |
| Helicopter tour | Passeio de helicóptero | _Voo de helicóptero_ em contexto operacional. |
| Base camp | Acampamento-base | Hifenizado conforme o Acordo Ortográfico (com maiúsculas em nomes próprios: _Acampamento-Base do Everest_). Incluir _acampamento base_ sem hífen nos aliases de busca. |
| Teahouse | Lodge / lodges | Termo natural no Brasil e em Portugal para hospedagens de trilha no Himalaia; _casa de chá_ apenas em contexto cultural. |
| High pass | Passo de alta montanha | Também _passo_ ou _colo_ (para _col_, como _Sherpani Col_). |
| Acclimatisation | Aclimatação | — |
| Itemised written quote | Orçamento detalhado por escrito | — |
| Buffer days | Dias de margem | — |
| Crampons / ice axe / fixed lines / harness | Crampons / piolet / cordas fixas / arnês | Vocabulário técnico consolidado de alpinismo em língua portuguesa. |
| Shortlist / saved trips | Seleção / roteiros salvos | Usar _roteiro(s)_ para itens do catálogo e _viagem_ para a jornada do cliente (_Planejar uma viagem_). |
| Enquiry forms (PDF) | Formulários de consulta (PDF) | Consulta rápida (PDF em inglês, 1 página) / Consulta detalhada (PDF em inglês, 4 páginas) |

## 3. Termos protegidos, exônimos e fidelidade factual

- **Termos mantidos literais:** `Frontier Treks`, `Frontier Treks & Expedition Pvt. Ltd.`, `Phurpu AB`, `Jenjen Lama`, `Dawa Phinjo Bhote`, `Reaching Himalayas Center (RHC)`, `rhcnepal.org`, `frontiertreks4@gmail.com`, `+977 9851245346`, `Boudha-6, Kathmandu, Nepal` (em prosa: `Boudha-6, Katmandu` / `Boudha, Katmandu`).
- **Acrônimos protegidos:** Preservar exatamente todos os acrônimos presentes na fonte inglesa: `OCR`, `IRD`, `PAN`, `VAT`, `NRB`, `DoT`, `NTB`, `TIMS`, `TAAN`, `NMA`, `KEEP`, `HRA`, `NNMGA`, `IFMGA`, `UIAGM`, `NATHM`, `CTMA`, `XMA`, `DTS`, `SDF`, `RAP`, `VFR`, `GoP`, `SWIFT`, `NPT`, `USD`, `NPR`, `RHC`, `PDF`. Sempre que o termo for traduzido em português, manter a sigla inglesa junto (ex.: `Permissão de Área Restrita (RAP)`, `Garantia de Pagamento (GoP)`, `regras de voo visual diurno (VFR)`).
- **Exônimos (`i18n/glossary.json`):** `Nepal`, `Katmandu` (com `Catmandu` adicionado como alias de busca em `search.json`), `Himalaia`, `Everest`, `Annapurna`, `Tibete`, `Paquistão`, `China` (além de `Butão`, `Índia`, `Quirguistão`, `Karakoram`, `Pamir Oriental`, `Xinjiang`).
- **Conceitos protegidos:**
  - **“Business As Mission”:** Manter a expressão inglesa entre aspas tipográficas (`“Business As Mission”`) na primeira menção junto à explicação localizada (_negócios com propósito_), preservando sempre a acolhida explícita a viajantes de todas as origens sem nenhuma expectativa religiosa.
  - **Status pendentes:** Traduzir `Pending Kathmandu record` como `Pendente de registro de Katmandu` e `Pending Kathmandu upload` como `Pendente de envio por Katmandu`, nunca sugerindo aprovação, verificação concluída ou filiação ativa.
  - **Idioma de atendimento:** Deixar sempre claro que o escritório em Boudha, Katmandu responde às consultas em inglês e que os idiomas falados pelos guias permanecem pendentes de confirmação.
  - **Afirmações proibidas:** Nunca inserir percentuais não auditados de doação, garantias de cume ou promessas de segurança absoluta.

## 4. Ortografia, pontuação, números e ICU

- **Aspas e travessões:** Usar aspas tipográficas `“…”`, travessões `—` para incisos explicativos e meia-risca `–` para intervalos numéricos ou sazonais (`março–maio`, `13–17 dias`, `USD 750–5.400`). Meses e dias da semana sempre em minúsculas (`domingo a sexta-feira`).
- **Números e medidas:**
  - Usar dígitos arábicos ocidentais (`0–9`), ponto como separador de milhar (`5.545 m`, `6.000 m`, `USD 100.000`), vírgula para decimais (`3,5%–4,0%`) e nenhum ponto em anos (`1989`, `2018`, `2029`).
  - Manter o sinal `%` colado ao número (`10%`, `20%–35%`, `100%`) e preservar todas as altitudes, faixas em `USD`, durações, anos e marcadores de aproximação (`~`, `cerca de`). Traduzir _8,000er_ como `pico de 8.000 m` para preservar o dado numérico `8000`.
- **Pluralização ICU (`pt`) e tags enriquecidas:** Todo bloco `{count, plural, ...}` deve conter as categorias CLDR `one` e `other` (ex.: `"{count, plural, one {# dia} other {# dias}}"`). Preservar intactos todos os nomes de placeholders `{...}` e todas as tags `<em>` e `<strong>`.
- **Página 404:** `NotFound.title` = `"Página não encontrada"`.
