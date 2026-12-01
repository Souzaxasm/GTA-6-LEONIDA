[README.md](https://github.com/user-attachments/files/35681388/README.md)
<div align="center">

# LEONIDA
### Guia Interativo de GTA VI

**Explore o estado de Leonida: mapa, cidades, regiões, missões, serviços, armas e veículos.**

<div align="center">

## 🌐 Acesse o site

**[👉 Abrir Leonida — Guia Interativo de GTA VI](https://souzaxasm.github.io/Aroma-Gr-o/)**

*Clique no link para visitar a versão publicada do projeto.*

</div>

---

![Projeto acadêmico](https://img.shields.io/badge/projeto-acadêmico-35d7cf?style=for-the-badge)
![Idioma](https://img.shields.io/badge/idioma-Português--BR-c9ed79?style=for-the-badge)
![Status](https://img.shields.io/badge/status-em%20desenvolvimento-ff9b62?style=for-the-badge)

</div>

---

## Sobre o projeto

**Leonida — Guia Interativo de GTA VI** é um projeto acadêmico desenvolvido para a disciplina **Desenvolvimento de Interfaces**, com a proposta de apresentar informações e recursos de exploração do universo de *Grand Theft Auto VI* em uma interface visual, responsiva e interativa.

O site reúne um mapa navegável e áreas de consulta organizadas por assunto. A identidade visual foi inspirada em mapas, painéis de navegação e materiais de exploração, usando uma paleta escura com detalhes em ciano e verde-lima.

> **Aviso:** este é um projeto independente, feito por fãs e sem vínculo, patrocínio ou aprovação da Rockstar Games. GTA, Grand Theft Auto e marcas relacionadas pertencem aos seus respectivos titulares. Informações de jogo podem mudar e devem ser conferidas nas fontes indicadas.

## Funcionalidades

- **Mapa interativo:** navegação pelo mapa, zoom, arraste, pesquisa, filtros por categoria e seleção de marcadores.
- **Exploração e progresso:** lista de locais, camadas de informação, marcação de itens encontrados e inclusão de pins personalizados, conforme os recursos disponíveis no mapa.
- **Guia de missões e locais:** diretório pesquisável com categorias de missões, barbearias, lojas e serviços.
- **Catálogo de armas:** cartões e filtros para consultar o arsenal apresentado no projeto.
- **Garagem de veículos:** pesquisa e filtros por tipo de veículo.
- **Carrossel de destaques:** apresentação visual das principais áreas do guia.
- **Acessibilidade:** tema escuro, claro ou automático, ampliação de conteúdo e opções adicionais de leitura e contraste.
- **Contato:** formulário demonstrativo para sugestões e correções.
- **Área de login:** interface demonstrativa para representar uma área do explorador.

### Importante sobre formulários e login

O projeto é estático e não possui backend. Os formulários e a tela de login são demonstrações de interface: **não enviam mensagens para um servidor, não criam contas e não autenticam usuários**. Não utilize senhas reais nesses campos.

## Identidade visual e acessibilidade

A identidade visual utiliza duas combinações principais:

| Uso | Cor | Código |
|---|---|---|
| Fundo principal (tema escuro) | Azul quase preto | `#071116` |
| Painéis | Azul petróleo escuro | `#0D1B21` |
| Cor de destaque | Ciano | `#35D7CF` |
| Destaque secundário | Verde-lima | `#C9ED79` |
| Texto principal | Branco suave | `#EAF1EC` |
| Texto secundário | Cinza azulado | `#8BA1A3` |
| Destaque complementar | Laranja | `#FF9B62` |

O ciano foi escolhido para comunicar tecnologia, navegação e interação; o verde-lima destaca estados e elementos importantes; os fundos escuros reforçam a atmosfera de painel/cartografia e ajudam a manter o foco no conteúdo. O tema claro oferece uma alternativa de leitura.

O projeto inclui recursos inspirados nas recomendações de acessibilidade da **WCAG**, como idioma da página, estrutura semântica, rótulos de formulário, textos alternativos em imagens, navegação por teclado, indicador de foco, link para pular ao conteúdo e opções de contraste e tamanho. A presença desses recursos não substitui uma auditoria: contraste, navegação e leitores de tela devem ser testados antes de declarar conformidade WCAG.

## Tecnologias utilizadas

- **HTML5:** estrutura e conteúdo das páginas.
- **CSS3:** layout responsivo, identidade visual, temas e estados visuais.
- **JavaScript (ES6+):** navegação entre abas, mapa, filtros, pesquisa, carrossel, formulários e preferências de acessibilidade.
- **LocalStorage:** armazenamento local de algumas preferências e progresso no navegador.
- **Google Fonts:** famílias Barlow Condensed e DM Sans.

Não é necessário instalar dependências ou executar um servidor para abrir a versão estática.

## Como executar localmente

1. Baixe este repositório ou faça o clone.
2. Mantenha a estrutura de pastas e arquivos.
3. Abra `index.html` em um navegador atualizado.

Para clonar:

```bash
git clone https://github.com/SEU-USUARIO/leonida-guia-interativo.git
cd leonida-guia-interativo
```

## Publicar no GitHub Pages

1. Envie os arquivos do projeto para a branch `main` do repositório.
2. No GitHub, abra **Settings → Pages**.
3. Em **Build and deployment**, escolha **Deploy from a branch**.
4. Selecione a branch `main` e a pasta `/(root)`.
5. Clique em **Save** e aguarde a publicação.
6. O GitHub exibirá o endereço público do site na mesma tela de Pages.

O arquivo `index.html` precisa permanecer na raiz do repositório. O arquivo `.nojekyll` incluído evita que o GitHub Pages aplique processamento Jekyll aos arquivos do projeto.

## Estrutura de pastas

```text
leonida-guia-interativo/
├── index.html              # Estrutura principal do site
├── README.md               # Documentação do projeto
├── .nojekyll               # Publicação estática no GitHub Pages
├── .gitignore              # Arquivos locais ignorados pelo Git
├── css/
│   └── style.css           # Estilos, temas e responsividade
├── js/
│   ├── app.js              # Dados e interações do mapa e catálogos
│   └── extra.js            # Tema, acessibilidade, carrossel e formulários
└── img/
    ├── mapa-leonida.jpg    # Imagem principal do mapa
    └── favicon.svg         # Ícone da aba do navegador
```

## Organização e manutenção

- Para alterar cores, tipografia, espaçamentos e responsividade, edite `css/style.css`.
- Para ajustar dados do mapa, marcadores, missões, armas ou veículos, consulte `js/app.js`.
- Para alterar tema, carrossel, preferências de acessibilidade e formulários, consulte `js/extra.js`.
- Para modificar textos, rótulos e estrutura das seções, edite `index.html`.
- Após cada alteração, teste em desktop e celular, além de navegar usando somente o teclado.

## Referências e créditos

- [Rockstar Games — Grand Theft Auto VI](https://www.rockstargames.com/VI) — referência oficial sobre o jogo e sua comunicação.
- [W3C — Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/) — diretrizes de acessibilidade para conteúdo web.
- [W3C — Understanding WCAG](https://www.w3.org/WAI/WCAG22/Understanding/) — explicações e critérios de sucesso da WCAG.
- [Nielsen Norman Group — 10 Usability Heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/) — princípios gerais de usabilidade.
- [MDN Web Docs — HTML](https://developer.mozilla.org/docs/Web/HTML), [CSS](https://developer.mozilla.org/docs/Web/CSS) e [JavaScript](https://developer.mozilla.org/docs/Web/JavaScript) — documentação técnica.
- [Google Fonts](https://fonts.google.com/) — tipografias Barlow Condensed e DM Sans.

Os dados e imagens relacionados a GTA VI devem ser tratados conforme suas fontes originais e direitos dos respectivos titulares. Quando uma informação não estiver confirmada oficialmente, ela deve ser identificada como estimativa, referência comunitária ou dado sujeito a atualização.

## Créditos acadêmicos

Projeto desenvolvido para a disciplina **Desenvolvimento de Interfaces — 2º semestre de 2026**.

- Instituição: CEUB
- Docente: Prof. Dr. Felipe Batista da Silva
- Autoria: preencher com o nome do(a) estudante
- RA: preencher com o registro acadêmico

---

<div align="center">

**LEONIDA — Guia Interativo de GTA VI**  
*Projeto acadêmico independente • Não oficial*

</div>
