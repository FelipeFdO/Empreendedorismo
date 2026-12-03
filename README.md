# 🚀 Empreenda! — Simulador de Negócios para o 3º Ano do Ensino Médio

Um jogo educativo **gratuito, responsivo e 100% em arquivo único (`index.html`)** criado para aulas de **Empreendedorismo** no 3º ano do Ensino Médio.

Os alunos fundam uma empresa do zero com capital limitado, tomam decisões mensais reais, enfrentam imprevistos de mercado, disputam clientes com concorrentes e acompanham a saúde financeira do negócio ao longo de várias aulas — podendo jogar tanto no **projetor da sala** quanto nos **celulares e computadores da escola**.

👉 **Testar online agora:** [felipefdo.github.io/Empreendedorismo](https://felipefdo.github.io/Empreendedorismo/)

---

## 🎯 O que o simulador trabalha na prática

- **Fundação do Negócio (4 passos):** escolha do **ramo** (7 setores reais, incluindo Alimentação, Tech, Moda, Estética, Pet, Serviços & Reparos e Sustentabilidade), **identidade**, **público-alvo**, **estrutura inicial** (começando de baixo: garagem, delivery/feira ou ponto pequeno) e **diferencial competitivo**.
- **Gestão Operacional Mensal:** preço, qualidade dos insumos, marketing, **Radar de Planejamento** (*Ponto de Equilíbrio* e alerta chamativo de **Alta Demanda / Gargalo de Capacidade**).
- **Equipe & Liderança (8 cargos + ações mensais):** Estagiário, Vendedor, Especialista, Marketing, **Limpeza & Manutenção**, Pós-Venda, **Analista Financeiro/Contador** e **Gerente Operacional**, além de encargos trabalhistas (+15%) e ações de motivação.
- **Investimentos & Escala (14 melhorias + Nível 1 ao 6):** desde Formalização MEI, Equipamentos e Loja Online até Energia Solar, App Próprio, Selo ISO, Centro de Distribuição e Marca Nacional.
- **🤝 Parcerias Estratégicas (7 contratos):** Marketplace/Apps de entrega (com comissão de 12% sobre receita!), Convênio com Escolas, Atacadista, Clube B2B, Criadores, Cooperativa ESG e Logística Regional.
- **⚔️ Concorrentes & Market Share:** 3 rivais dinâmicos do mesmo setor que reagem ao crescimento da empresa, com gráfico de fatia de mercado e comparativo de preço/qualidade/reputação.
- **💬 Avaliações da Loja:** comentários automáticos de clientes (1★ a 5★) reagindo ao que aconteceu no mês, com opção de responder críticas ou enviar cortesia para recuperar a reputação.
- **📊 Educação Financeira Real:** DRE simplificado todo mês, **teto do MEI (R$ 6.750/mês) → Simples Nacional (6% a 13%)**, microcrédito com juros, gráfico de evolução, alerta de caixa negativo/falência e **Relatório Imprimível (PDF)** para avaliação.
- **Recursos para Sala de Aula:** botão **`📺 Projetor`** (amplia fontes e contraste), botão **`📱 QR Code`** (gera QR Code na hora sem depender de sites externos) e **`🏆 Ranking da Turma`**.

---

## 👩‍🏫 Passo a Passo para Outros Professores Usarem

Você pode escolher entre **3 formas de uso**, dependendo do tempo que tiver para preparar a aula:

### Opção 1 — Usar imediatamente sem configurar nada (1 minuto)

Ideal para testar hoje mesmo ou usar **100% offline** em laboratórios sem internet:

1. No topo desta página no GitHub, clique no botão verde **`<> Code`** → **`Download ZIP`** e extraia a pasta no seu computador.
2. Dê um duplo clique no arquivo **`index.html`** para abrir no navegador (Chrome, Edge, Firefox ou Safari).
3. No projetor da sala, clique em **`📺 Projetor`** no canto superior direito para aumentar o tamanho das letras.
4. **Como salvar entre aulas sem internet:** cada grupo clica em **`💾 Salvar / Importar`** → **`📋 Copiar Código`** (ou **`⬇️ Baixar Arquivo .json`**) e envia no Google Classroom ou WhatsApp. Na aula seguinte, basta colar em **`💾 Salvar / Importar`** para continuar ou reunir todos no **`🏆 Ranking da Turma`**.

---

### Opção 2 — Receber os saves automaticamente na SUA Planilha Google (3 minutos)

Se você quiser que os alunos cliquem em **`☁️ Enviar ao Prof.`** e o progresso de todos os grupos caia **automaticamente na sua própria Planilha Google** (sem copiar/colar códigos):

1. Crie uma planilha em branco no seu Google Drive acessando [sheets.new](https://sheets.new) (ex.: *"Empreenda 3º Ano — Turma A"*).
2. Na planilha, clique no menu superior em **`Extensões` → `Apps Script`**.
3. Apague o código que vier escrito e cole todo o conteúdo do arquivo [`apps-script-professor.js`](./apps-script-professor.js) deste repositório.
4. Clique em **Salvar** (ícone de disquete).
5. No canto superior direito, clique em **`Implantar` → `Nova implantação`**:
   - **Selecionar tipo** (ícone de engrenagem): escolha **App da Web**.
   - **Executar como:** **Eu** (seu e-mail).
   - **Quem pode acessar:** **Qualquer pessoa**.
6. Clique em **Implantar**, autorize o acesso à sua própria planilha (se aparecer aviso *"O Google não verificou este app"*, clique em **Avançado → Acessar projeto (não seguro)** — o script é seu mesmo!) e **copie o link gerado** (ele termina em `/exec`).
7. **Como usar o seu link:**
   - **Rápido:** abra o jogo, clique em **`💾 Salvar / Importar`** → abra **`⚙️ Configurar / trocar link da planilha (Professor)`**, cole o seu link `/exec` e clique em **Salvar Link**.
   - **Recomendado (para toda a turma já abrir conectada automaticamente):** faça a **Opção 3** abaixo e cole o seu link uma única vez dentro do `index.html`!

---

### Opção 3 — Ter o SEU próprio link no GitHub Pages com a sua planilha (5 minutos, sem instalar nada!)

Assim você tem um site só seu (com o seu QR Code e já conectado direto na sua Planilha Google):

1. Crie uma conta gratuita no [GitHub](https://github.com) (caso ainda não tenha).
2. No canto superior direito desta página, clique em **`Fork`** → **`Create fork`** (isso cria uma cópia independente deste projeto na sua conta).
3. Na sua cópia, clique no arquivo **`index.html`** e depois no ícone de lápis (**Edit this file**).
4. Use `Ctrl + F` para encontrar estas duas linhas (perto da linha 2958):
   ```js
   const DEFAULT_SHARE_URL = 'https://felipefdo.github.io/Empreendedorismo/';
   const TEACHER_SYNC_URL = 'https://script.google.com/macros/s/.../exec';
   ```
   - Em **`DEFAULT_SHARE_URL`**, coloque o link do seu próprio GitHub Pages: `https://SEU-USUARIO.github.io/Empreendedorismo/` (troque `SEU-USUARIO` pelo seu nome de usuário do GitHub).
   - Em **`TEACHER_SYNC_URL`**, cole o link `/exec` da sua Planilha Google (criado na Opção 2) — ou deixe vazio `''` se não for usar planilha.
5. Clique no botão verde **`Commit changes...`** para salvar.
6. Ative o site gratuito: vá na aba **`Settings`** → menu lateral **`Pages`** → em *Branch*, selecione **`main`** e **`/ (root)`** → clique em **`Save`**.
7. Aguarde ~1 minuto e acesse `https://SEU-USUARIO.github.io/Empreendedorismo/`!
8. Na sala de aula, clique em **`📱 QR Code`** no topo do jogo para projetar o QR Code do seu link — os alunos apontam a câmera do celular e começam a jogar na hora!

---

## 📚 Roteiro Pedagógico Sugerido

Consulte o arquivo [`guia-do-professor.md`](./guia-do-professor.md) para ver:
- Sugestão de cronograma para **5 a 6 aulas** (da ideação e Canvas ao Pitch Final);
- Perguntas de debate conectando cada rodada aos conceitos de Empreendedorismo;
- Sugestão de **rubrica de avaliação** (valorizando análise financeira e aprendizado com erros, não só quem ficou em 1º lugar no ranking).

---

## 📁 Arquivos do Projeto

| Arquivo | Para que serve |
| :--- | :--- |
| [`index.html`](./index.html) | O simulador completo (HTML + CSS + JS em um único arquivo, funciona online ou offline). |
| [`guia-do-professor.md`](./guia-do-professor.md) | Roteiro de aulas, perguntas para debate e critérios de avaliação. |
| [`apps-script-professor.js`](./apps-script-professor.js) | Código pronto para colar no Google Apps Script e receber os saves dos alunos numa Planilha Google. |

---

## 🤝 Contribuições e Uso Livre

Projeto criado para uso educacional em sala de aula. Fique à vontade para fazer **Fork**, adaptar setores, valores, eventos aleatórios à realidade da sua escola/cidade e compartilhar com outros professores!
