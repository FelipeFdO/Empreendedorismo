/**
 * ============================================================================
 * EMPREENDA! — SCRIPT DA PLANILHA DO PROFESSOR (GOOGLE APPS SCRIPT)
 * ============================================================================
 * COMO CONFIGURAR EM 2 MINUTOS (100% GRATUITO NO SEU GOOGLE DRIVE):
 *
 * 1. Crie uma Planilha Google nova em https://sheets.new (ex.: "Saves Empreenda 3º Ano").
 * 2. No menu superior, clique em: Extensões -> Apps Script.
 * 3. Apague o código padrão e cole TODO este arquivo lá dentro.
 * 4. Clique em Salvar (ícone de disquete).
 * 5. No canto superior direito, clique em: Implantar -> Nova implantação.
 *    - Tipo: App da Web
 *    - Executar como: Eu (seu e-mail)
 *    - Quem pode acessar: Qualquer pessoa
 * 6. Clique em Implantar, autorize o acesso à sua própria planilha e COPIE o link gerado
 *    (termina com /exec).
 * 7. Cole esse link na constante TEACHER_SYNC_URL do arquivo index.html (ou no campo
 *    "Envio Direto para a Planilha do Professor" dentro do jogo).
 *
 * Pronto! Quando os alunos clicarem em "Enviar Save para o Professor", cada empresa
 * aparece (e se atualiza) automaticamente numa linha da sua planilha — e você pode
 * clicar em "Puxar Turma da Planilha" no Ranking da Turma no projetor!
 * ============================================================================
 */

const SHEET_NAME = 'Turma';
const HEADERS = [
  'ID', 'Empresa', 'Grupo', 'Ramo', 'Mês', 'Nível',
  'Caixa', 'Patrimônio', 'Reputação', 'Fiéis', 'Status',
  'Último Envio', 'SaveJSON'
];

function getOrCreateSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
  }
  return sheet;
}

function compactSaveJsonIfNeeded_(rawJson) {
  if (!rawJson || rawJson.length <= 45000) return rawJson || '';
  try {
    const obj = JSON.parse(rawJson);
    if (Array.isArray(obj.history) && obj.history.length > 20) {
      obj.history = obj.history.slice(-20).map(function(r) {
        return {
          month: r.month, monthLabel: r.monthLabel, demand: r.demand, capacity: r.capacity,
          sales: r.sales, lostSales: r.lostSales || 0, revenue: r.revenue,
          variableCosts: r.variableCosts || 0,
          fixedBreakdown: { total: r.fixedBreakdown ? (r.fixedBreakdown.total || 0) : 0 },
          netProfit: r.netProfit, cashAfter: r.cashAfter, reputation: r.reputation,
          eventIcon: r.eventIcon || '', eventTitle: r.eventTitle || '', choiceLabel: r.choiceLabel || ''
        };
      });
    }
    if (Array.isArray(obj.reviews) && obj.reviews.length > 10) {
      obj.reviews = obj.reviews.slice(0, 10);
    }
    return JSON.stringify(obj).slice(0, 49000);
  } catch (e) {
    return rawJson.slice(0, 49000);
  }
}

// Recebe o save enviado pelo aluno (POST)
function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);
    const data = JSON.parse(e.postData.contents || '{}');
    const sheet = getOrCreateSheet_();
    const rows = sheet.getDataRange().getValues();

    const safeJson = compactSaveJsonIfNeeded_(data.saveJson || '');
    const rowData = [
      data.id || '',
      data.name || '',
      data.members || '',
      data.sector || '',
      data.month || 1,
      data.stage || 1,
      data.cash || 0,
      data.netWorth || 0,
      data.reputation || 0,
      data.loyalCustomers || 0,
      data.status || 'active',
      new Date().toLocaleString('pt-BR'),
      safeJson
    ];

    // Atualiza a linha existente daquela empresa, ou cria uma nova
    let updated = false;
    for (let i = 1; i < rows.length; i++) {
      if (rows[i][0] === data.id && data.id) {
        sheet.getRange(i + 1, 1, 1, HEADERS.length).setValues([rowData]);
        updated = true;
        break;
      }
    }
    if (!updated) {
      sheet.appendRow(rowData);
    }

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true, updated }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    try { lock.releaseLock(); } catch (_) {}
  }
}

// Devolve todos os saves da turma para o Ranking no projetor do professor (GET)
function doGet(e) {
  try {
    const sheet = getOrCreateSheet_();
    const rows = sheet.getDataRange().getValues();
    const companies = [];
    for (let i = 1; i < rows.length; i++) {
      const jsonStr = rows[i][12];
      if (!jsonStr) continue;
      // Garante que os números da tabela (Mês, Nível, Caixa, etc.) nunca fiquem atrás do SaveJSON
      try {
        const obj = JSON.parse(jsonStr);
        const rowMonth = Number(rows[i][4]) || 0;
        if (rowMonth > (obj.month || 0)) {
          obj.month = rowMonth;
          obj.stage = Number(rows[i][5]) || obj.stage;
          obj.cash = Number(rows[i][6]);
          obj.reputation = Number(rows[i][8]) || obj.reputation;
          obj.loyalCustomers = Number(rows[i][9]) || obj.loyalCustomers;
          obj.status = rows[i][10] || obj.status;
          companies.push(JSON.stringify(obj));
        } else {
          companies.push(jsonStr);
        }
      } catch (_) {
        companies.push(jsonStr);
      }
    }
    return ContentService
      .createTextOutput(JSON.stringify({ ok: true, companies }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
