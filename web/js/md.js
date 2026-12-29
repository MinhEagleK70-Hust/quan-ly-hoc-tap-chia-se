/* Markdown sang HTML. Mọi thẻ HTML đều bị vô hiệu. Không nhận ảnh và liên kết, vì chữ do AI viết có thể bị tài liệu lạ dẫn dắt. */
const tex = (s, block) => { try { return TeX.html(s, block); } catch { return `<code>${esc(s)}</code>`; } };
function inline(s) {
  const keep = [], put = h => `\u0001${keep.push(h) - 1}\u0001`;
  s = s.replace(/`([^`]+)`/g, (_, c) => put(`<code>${esc(c)}</code>`))
    .replace(/\\\$/g, () => put('$'))
    .replace(/\$\$([^$]+)\$\$/g, (_, m) => put(tex(m, true)))
    .replace(/\$(?!\s)([^$]*?[^\s$])\$/g, (_, m) => put(tex(m, false)))
    .replace(/\\\[(.+?)\\\]/g, (_, m) => put(tex(m, true)))
    .replace(/\\\((.+?)\\\)/g, (_, m) => put(tex(m, false)));
  s = esc(s)
    .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
    .replace(/(^|[^*\w])\*([^*\s](?:[^*]*[^*\s])?)\*(?!\w)/g, '$1<i>$2</i>');
  for (let k = 0; k < 3 && /\u0001/.test(s); k++) s = s.replace(/\u0001(\d+)\u0001/g, (_, n) => keep[n]);
  return s;
}
function md(src) {
  const L = src.replace(/\r/g, '').split('\n'), out = []; let i = 0;
  const isList = l => /^\s*([-*+]|\d+[.)])\s+/.test(l);
  const special = l => /^\s*$|^#{1,6}\s|^(```|~~~)|^\s*\$\$|^>|^(---+|\*\*\*+)\s*$/.test(l) || isList(l) || /^\|/.test(l);
  function list(ind) {
    const ord = /^\s*\d/.test(L[i]), st = ord ? parseInt(L[i]) : 1; let h = '';
    while (i < L.length && isList(L[i])) {
      const d = L[i].match(/^\s*/)[0].length;
      if (d < ind || (d === ind && /^\s*\d/.test(L[i]) !== ord)) break;
      if (d > ind + 1) { h = h.replace(/<\/li>$/, '') + list(d) + '</li>'; continue; }
      let t = L[i++].replace(/^\s*([-*+]|\d+[.)])\s+/, '');
      while (i < L.length && /^\s{2,}\S/.test(L[i]) && !isList(L[i])) t += ' ' + L[i++].trim();
      h += `<li>${inline(t)}</li>`;
    }
    return ord ? `<ol start="${st}">${h}</ol>` : `<ul>${h}</ul>`;
  }
  while (i < L.length) {
    const l = L[i]; let m;
    if (/^\s*$/.test(l)) { i++; continue; }
    if ((m = /^(```|~~~)\s*(\S*)/.exec(l))) {
      const b = []; i++; while (i < L.length && !L[i].startsWith(m[1])) b.push(L[i++]); i++;
      out.push(`<pre><code>${esc(b.join('\n'))}</code></pre>`); continue;
    }
    if (/^\s*\$\$/.test(l) && !/^\s*\$\$[^$]+\$\$\s*\S/.test(l)) {
      let t = l.trim().slice(2); i++;
      while (!/\$\$\s*$/.test(t) && i < L.length) t += '\n' + L[i++];
      out.push(`<div class="eq">${tex(t.replace(/\$\$\s*$/, ''), true)}</div>`); continue;
    }
    if ((m = /^(#{1,6})\s+(.*)/.exec(l))) { const n = Math.min(6, m[1].length + 1); out.push(`<h${n}>${inline(m[2])}</h${n}>`); i++; continue; }
    if (/^(---+|\*\*\*+)\s*$/.test(l)) { out.push('<hr>'); i++; continue; }
    if (/^>/.test(l)) { const b = []; while (i < L.length && /^>/.test(L[i])) b.push(L[i++].replace(/^>\s?/, '')); out.push(`<blockquote>${md(b.join('\n'))}</blockquote>`); continue; }
    if (/^\|/.test(l)) {
      const r = []; while (i < L.length && /^\|/.test(L[i])) r.push(L[i++]);
      const cells = x => { const k = []; return x.replace(/\$[^$]*\$|`[^`]*`/g, z => `\u0002${k.push(z) - 1}\u0002`).trim().replace(/^\||\|$/g, '').split('|').map(c => inline(c.trim().replace(/\u0002(\d+)\u0002/g, (_, n) => k[n]))); };
      const hd = r[1] && /^\|[\s:|-]+$/.test(r[1]);
      out.push(`<div class="scroll"><table>${hd ? `<thead><tr>${cells(r[0]).map(c => `<th>${c}</th>`).join('')}</tr></thead>` : ''}<tbody>${r.slice(hd ? 2 : 0).map(x => `<tr>${cells(x).map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`); continue;
    }
    if (isList(l)) { out.push(list(l.match(/^\s*/)[0].length)); continue; }
    const p = [L[i++]]; while (i < L.length && !special(L[i])) p.push(L[i++]);
    out.push(`<p>${inline(p.join(' '))}</p>`);
  }
  return out.join('\n');
}

