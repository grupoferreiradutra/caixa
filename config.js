// Endereço do servidor (App da Web publicado no Apps Script da planilha "Caixa Dutra").
window.CAIXA_API = 'https://script.google.com/macros/s/AKfycbxOekTSQF2nfcI0jxVBL_eg1AZCyNPVJWRBw6QjRVEB5AmZ0YQFkwdkczwHbW8_fuzo/exec';

window.api = async function (acao, dados) {
  let r, j;
  try {
    r = await fetch(window.CAIXA_API, { method: 'POST', body: JSON.stringify(Object.assign({ acao: acao }, dados || {})) });
  } catch (e) { throw new Error('Sem internet. Nada foi perdido: tente de novo.'); }
  try { j = await r.json(); } catch (e) { throw new Error('O servidor não respondeu direito. Tente de novo.'); }
  if (!j.ok) throw new Error(j.erro || 'Erro desconhecido.');
  return j.dados;
};

// Ajudas usadas nas duas telas
window.$ = id => document.getElementById(id);
window.esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
window.reais = n => Number(n || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
window.isoDia = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
window.brDia = s => s.split('-').reverse().join('/');
window.guardar = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
window.lembrar = k => { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } };

// "107" -> 107 | "107,5" -> 107.5 | "1.200,50" -> 1200.5 | "7.50" -> 7.5 | inválido -> NaN
window.lerValor = function (s) {
  s = String(s).replace(/[R$\s]/g, '');
  if (s.includes(',')) s = s.replace(/\./g, '').replace(',', '.');
  else if (!/^\d+\.\d{1,2}$/.test(s)) s = s.replace(/\./g, '');
  return /^\d+(\.\d{1,2})?$/.test(s) ? Number(s) : NaN;
};

if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
