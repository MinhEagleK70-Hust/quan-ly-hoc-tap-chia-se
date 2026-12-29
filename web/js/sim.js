/* Trang Mô phỏng: chạy code từng bước, có nút bấm. Bài mẫu nằm ở STUDY.c[mã môn].sims (tệp study/<môn>-mophong.js), code tự nhập lưu ở S.study[mã môn].sim = { code, in }.
   cpp.js chạy code, simve.js vẽ hình, tệp này lo giao diện. Mọi thứ chạy ngay trong trình duyệt, không cần mạng hay AI. */
const SIMSP = [[.5, '0,5×'], [1, '1×'], [2, '2×'], [4, '4×']], simOf = (id, t) => (STUDY.c[id].sims || []).filter(x => x.t === t), simGet = (id, k) => (STUDY.c[id].sims || []).find(x => x.id === k), simCalm = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
let SM = null, simT = 0, simSp = 1, simV = {}, simEr = null, simOpt = {}, simSave = 0, simPen = null, simEl = null;

/* ===== Dữ liệu vào ===== */
const simNums = s => String(s).split(/[\s,;]+/).filter(Boolean);
/* Trả về [giá trị đưa vào code, lỗi, số phần tử]. */
function simCheck(f, s) {
  s = String(s ?? '').trim(); if (f.t === 'sel') return [f.o[+s]?.[1] ?? f.o[0][1]]; if (f.t === 'str') return !s ? ['', `${f.n}: chưa nhập gì.`] : s.length > f.max ? ['', `${f.n}: tối đa ${f.max} ký tự.`] : !f.re.test(s) ? ['', `${f.n}: ${f.msg}`] : [s];
  const L = f.t === 'num' ? [s] : simNums(s), lo = f.lo ?? -99, hi = f.hi ?? 999; if (f.t === 'arr' && (L.length < (f.min ?? 1) || L.length > f.max)) return ['', `${f.n}: cần từ ${f.min ?? 1} đến ${f.max} số.`];
  for (const x of L) { if (!/^-?\d+$/.test(x)) return ['', x ? `${f.n}: “${x}” không phải số nguyên.` : `${f.n}: chưa nhập số.`]; if (+x < lo || +x > hi) return ['', `${f.n}: mỗi số nằm trong khoảng ${lo} đến ${hi}.`]; }
  const V = L.map(Number); if (f.uniq && new Set(V).size < V.length) return ['', `${f.n}: các số không được trùng nhau.`]; if (f.sort) V.sort((a, b) => a - b); return [V.join(', '), '', V.length];
}
const simVals = x => ({ ...Object.fromEntries((x.in || []).map(f => [f.k, f.v])), ...simV[x.id] });
/* Thay «K» bằng giá trị, «K#» bằng số phần tử. */
function simFill(x, V) { let s = x.code.replace(/^\n/, ''), er = ''; const P = {}; for (const f of x.in || []) { const [v, e, n] = simCheck(f, V[f.k]); er ||= e || ''; P[f.k] = v; P[f.k + '#'] = n ?? String(v).length; } er ||= x.chk?.(P, V) || ''; for (const k in P) s = s.replaceAll(`«${k}»`, P[k]); return [s, er]; }
const simCfg = (x, V) => { const c = typeof x.view === 'function' ? x.view(V) : x.view || {}; return enObj({ ...c, views: c.views?.map(v => ({ ...v })) }); };

/* ===== Trang danh sách ===== */
const simBack = `aria-label="Về danh sách mô phỏng" title="Danh sách mô phỏng"`, simHead = (h, p, more = '') => `<header class="ph sh simh"><a class="round soft" href="#practice/${stC}/sim" ${simBack}>${ico(I.back)}</a><h1>${h}</h1><p>${p}</p><div>${more}</div></header>`;
function simPage() {
  const C = STUDY.c[stC]; if (seen === 'code') return simEdit(); if (seen === 'so-sanh') return simCmp(); const x = simGet(stC, seen); if (x) return simPlay(x); const last = [...C.topics].reverse().find(t => simOf(stC, t.id).some(x => x.cmp))?.id;
  return `${sHead(stC, 'Xem code chạy từng bước', `<a class="pill dark" href="#practice/${stC}/sim/code">Tự nhập code ${ico(I.go)}</a>`)}<div class="scr"><div class="simls">${C.topics.map(t => [t, simOf(stC, t.id)]).filter(x => x[1].length).map(([t, L]) => `<section class="glass block"><h2>${esc(t.n)}</h2><ul>${L.map(x => `<li><a href="#practice/${stC}/sim/${x.id}"><b>${esc(x.n)}</b><small>${esc(x.d)}</small></a></li>`).join('')}${t.id === last ? `<li><a href="#practice/${stC}/sim/so-sanh"><b>So sánh các thuật toán sắp xếp</b><small>Chạy tất cả trên cùng một dãy, đếm số lần so sánh và số lần ghi.</small></a></li>` : ''}</ul></section>`).join('')}</div></div>`;
}

/* ===== Chạy ===== */
function simLoad(x) {
  const V = simVals(x), [s, er] = simFill(x, V), key = `${stC}/${x.id}/${EN.on}/${s}`; if (er) { delete simV[x.id]; return simLoad(x); } if (SM?.key === key) return;
  simStop(); const R = CPP.run(s, { ann: 1, max: 6000 }); SM = { key, code: s, x, R, Z: SIMV.prep(R, simCfg(x, V)), i: 0, play: false };
}
const simMsg = s => esc(s).replace(/\*\*(.+?)\*\*/g, (_, x) => `<b class="${x === 'đúng' ? 'yes' : x === 'sai' ? 'no' : ''}">${x}</b>`).replace(/`(.+?)`/g, '<code>$1</code>');
/* Tô màu code. */
const SIMKW = /\b(int|void|char|bool|float|double|long|short|unsigned|struct|class|typedef|enum|return|if|else|for|while|do|switch|case|default|break|continue|new|delete|public|private|const|static|using|namespace|template|typename|true|false|NULL|nullptr|this|sizeof|string|auto)\b/g;
const simTok = l => { const o = []; let r = l; while (r) { const m = /^("(?:\\.|[^"\\])*"?|'(?:\\.|[^'\\])*'?)|^(\/\/.*|\/\*.*?(?:\*\/|$))|^(#\w+)|^[^"'/#]+|^./.exec(r); o.push(m[1] ? `<i class="st">${esc(m[0])}</i>` : m[2] ? `<i class="cm">${esc(m[0])}</i>` : m[3] ? `<i class="kw">${esc(m[0])}</i>` : esc(m[0]).replace(SIMKW, '<i class="kw">$1</i>')); r = r.slice(m[0].length); } return o.join(''); };
const simCodeH = s => `<ol class="simcd">${s.replace(/\s+$/, '').split('\n').map(l => `<li>${simTok(l) || ' '}</li>`).join('')}</ol>`;
const SIMLG = { rd: 'Đang xem', wr: 'Vừa ghi' }, simI = { a: 'M7 5v14M18 6l-7 6 7 6z', b: 'M15 6l-7 6 7 6z', c: 'M9 6l7 6-7 6z', d: 'M17 5v14M6 6l7 6-7 6z', p: 'M8 5.5v13l11-6.5z', s: 'M9 6v12M15 6v12' };
const simBtn = (a, ic, lb) => `<button type="button" data-a="sim" data-v="${a}" class="round soft" aria-label="${lb}" title="${lb}">${ico(ic)}</button>`;
const simBody = lg => `<div class="simm" role="status"></div><div class="sims scr" data-t="sims"><svg class="sm" role="img" aria-label="Hình của bước đang xem"></svg></div>
  <ul class="simg">${Object.entries(lg).filter(x => x[1]).map(([k, t]) => `<li><i class="${k}"></i>${esc(t)}</li>`).join('')}<li class="cnt"></li></ul>
  <div class="simc"><input type="range" name="simi" min="0" max="${SM.R.steps.length - 1}" value="${SM.i}" aria-label="Kéo tới bước bất kỳ"><div>${simBtn('home', simI.a, 'Về đầu')}${simBtn('back', simI.b, 'Bước trước')}<button type="button" data-a="sim" data-v="play" class="pill dark simpl"></button>${simBtn('next', simI.c, 'Bước sau')}${simBtn('end', simI.d, 'Về cuối')}<b class="simn"></b><div class="seg" role="group" aria-label="Tốc độ">${SIMSP.map(([v, t]) => `<button type="button" data-a="simsp" data-v="${v}" class="${v === simSp ? 'on' : ''}" aria-pressed="${v === simSp}">${t}</button>`).join('')}</div></div></div>`;
const simSide = () => `<div class="simr"><section class="glass block simk"><div class="fh"><h2>Code</h2>${btn('simcopy', 'Chép code', 'link')}</div><div class="scr" data-t="simk">${simCodeH(CPP.strip(SM.code))}</div></section><section class="glass block simw scr" data-t="simw"><div class="simvr"></div><div class="simst"></div><div class="simot"></div></section></div>`;
const simField = (f, v) => `<label class="${f.t}">${esc(f.n)}${f.t === 'sel' ? `<select name="${f.k}">${f.o.map((o, k) => `<option value="${k}"${+v === k ? ' selected' : ''}>${esc(o[0])}</option>`).join('')}</select>` : `<input name="${f.k}" value="${esc(v)}" autocomplete="off" spellcheck="false"${f.t === 'num' ? ' inputmode="numeric"' : ''}>`}</label>`;
function simPlay(x) {
  simLoad(x); const V = simVals(x), C = STUDY.c[stC], L = C.sims, nx = L[L.indexOf(x) + 1], T = C.topics.find(t => t.id === x.t);
  return `${simHead(esc(x.n), esc(x.d), `${btn('simfork', 'Sửa code này', 'pill thin')}${nx ? `<a class="pill thin" href="#practice/${stC}/sim/${nx.id}">Bài sau</a>` : ''}`)}
  <div class="simp"><section class="glass block siml">${x.in?.length ? `<form class="simin" data-f="simin">${x.cases ? `<label>Dữ liệu<select data-simcase><option value="">Tự nhập</option>${x.cases.map((c, k) => `<option value="${k}"${x.in.every(f => String(V[f.k]) === String(c[1][f.k] ?? f.v)) ? ' selected' : ''}>${esc(c[0])}</option>`).join('')}</select></label>` : ''}${x.in.map(f => simField(f, V[f.k])).join('')}<button class="pill thin">Nạp</button>${!x.nr && x.in.some(f => f.t === 'arr') ? btn('simrnd', 'Ngẫu nhiên', 'pill thin') : ''}</form><p class="err2" role="alert"></p>` : ''}${simBody({ ...SIMLG, ...x.lg })}</section>${simSide()}</div>
  <p class="note simnt">${x.r ? `${C.simr || 'Slide'}: ${x.r.map(r => slide(stC, r)).join('; ')}. ` : ''}${esc(x.src || '')} ${T && (isRd(stC) || isLes(stC)) ? `<a href="#practice/${stC}/path/${T.id}">Đọc bài học</a>` : ''}</p>`;
}

/* ===== Vẽ bước đang xem ===== */
function simMount() {
  const s = view === 'practice' && stX === 'sim' ? $('svg.sm') : null; if (!s || !SM?.Z) { simStop(); simPen = null; if ($('.simed')) simGut(); return; } simPen = SIMV.pen(s); simEl = s; simFit(); simShow(0);
}
function simFit() { const b = $('.sims'); if (!b || !SM?.Z) return; const W = SM.Z.W + 20, H = SM.Z.H + 12, w = b.clientWidth - 4, h = b.clientHeight - 10, k = Math.max(Math.min(w / W, h / H, 1.3), Math.min(.6, w / W)); simEl.setAttribute('viewBox', `-10 -6 ${W} ${H}`); simEl.setAttribute('width', Math.floor(W * k)); simEl.setAttribute('height', Math.floor(H * k)); }
function simStop() { clearTimeout(simT); if (SM) SM.play = false; }
function simShow(ms = simCalm() ? 0 : 340 / Math.max(1, simSp * .8)) {
  const { R, Z, i } = SM, st = R.steps[i], n = R.steps.length, m = $('.simm'); if (!m || !simPen) return; simPen(Z.scene(i), ms); m.innerHTML = `<p>${simMsg((st.msg || '').replace(/\b1000000000\b/g, '∞'))}</p>`; m.classList.toggle('bad', !!st.err); $('[name=simi]').value = i; $('.simn').textContent = `Bước ${i + 1} / ${n}`;
  const p = $('.simpl'), pl = String(SM.play); if (p.dataset.on !== pl) { p.dataset.on = pl; p.innerHTML = `${ico(SM.play ? simI.s : simI.p)}${SM.play ? 'Dừng' : 'Chạy'}`; } for (const [k, v] of [['home', !i], ['back', !i], ['next', i === n - 1], ['end', i === n - 1]]) $(`[data-a=sim][data-v=${k}]`).disabled = v;
  $('.cnt').innerHTML = SM.x?.cnt !== 0 && (st.cmp || st.wr) ? `So sánh <b>${st.cmp}</b> lần, ghi <b>${st.wr}</b> lần` : ''; $('.simcd .on')?.removeAttribute('class');
  const l = st.line && $(`.simcd li:nth-child(${st.line})`); if (l) { l.className = `on ${st.err ? 'bad' : st.yes == null ? '' : st.yes ? 'yes' : 'no'}`; const b = $('.simk .scr'), y = l.offsetTop - b.offsetTop; if (y < b.scrollTop + 22 || y > b.scrollTop + b.clientHeight - 46) b.scrollTo({ top: y - b.clientHeight / 2.6, behavior: ms ? 'smooth' : 'auto' }); }
  const V = SIMV.vars(Z, i), F = st.fr.filter(f => !f.mute).reverse(); $('.simvr').innerHTML = V.length ? `<h3>Biến${F[0] ? ` trong ${esc(F[0].fn)}` : ''}</h3><ul class="vr">${V.map(v => `<li class="${v.ch ? 'ch' : ''}"><span>${esc(v.n)}</span><b>${esc(v.v)}</b></li>`).join('')}</ul>` : '';
  $('.simst').innerHTML = F.length && (F.length > 1 || F[0].fn !== 'main') ? `<h3>Hàm đang gọi</h3><ol class="stk">${F.slice(0, 8).map((f, k) => `<li class="${k ? '' : 'top'}">${esc(Z.cfg.sig?.(f.sig) ?? f.sig)}</li>`).join('')}${F.length > 8 ? `<li>và ${F.length - 8} hàm bên dưới</li>` : ''}</ol>` : ''; $('.simot').innerHTML = R.out ? `<h3>In ra màn hình</h3><pre>${esc(R.out.slice(0, st.out)) || ' '}</pre>` : '';
}
function simTo(i, ms) { if (!SM?.Z) return; SM.i = Math.max(0, Math.min(SM.R.steps.length - 1, i)); simShow(ms); }
function simTick() { clearTimeout(simT); if (!SM?.play) return; if (SM.i >= SM.R.steps.length - 1) { SM.play = false; simShow(0); return; } simTo(SM.i + 1); simT = setTimeout(simTick, 1150 / simSp); }

/* ===== Tự nhập code ===== */
const SIMTPL = [
  ['Sắp xếp mảng', `#include <iostream>
using namespace std;

void bubbleSort(int a[], int n) {
    for (int i = 0; i < n - 1; i++)
        for (int j = 0; j < n - 1 - i; j++)
            if (a[j] > a[j + 1])
                swap(a[j], a[j + 1]);
}

int main() {
    int a[] = {5, 2, 8, 1, 9, 3};
    int n = 6;
    bubbleSort(a, n);
    for (int i = 0; i < n; i++) cout << a[i] << " ";
    return 0;
}`],
  ['Danh sách liên kết', `#include <iostream>
using namespace std;

struct Node {
    int data;
    Node* next;
};

void addTail(Node*& head, int x) {
    Node* p = new Node;
    p->data = x;
    p->next = NULL;
    if (head == NULL) {
        head = p;
        return;
    }
    Node* q = head;
    while (q->next != NULL) q = q->next;
    q->next = p;
}

int main() {
    Node* head = NULL;
    addTail(head, 10);
    addTail(head, 20);
    addTail(head, 30);
    for (Node* p = head; p != NULL; p = p->next)
        cout << p->data << " ";
    return 0;
}`],
  ['Cây tìm kiếm', `#include <iostream>
using namespace std;

struct Node {
    int key;
    Node *left, *right;
};

Node* insert(Node* root, int x) {
    if (root == NULL) {
        Node* p = new Node;
        p->key = x;
        p->left = p->right = NULL;
        return p;
    }
    if (x < root->key) root->left = insert(root->left, x);
    else root->right = insert(root->right, x);
    return root;
}

void inOrder(Node* root) {
    if (root == NULL) return;
    inOrder(root->left);
    cout << root->key << " ";
    inOrder(root->right);
}

int main() {
    int a[] = {50, 30, 70, 20, 40, 60};
    Node* root = NULL;
    for (int i = 0; i < 6; i++) root = insert(root, a[i]);
    inOrder(root);
    return 0;
}`],
  ['Ngăn xếp viết bằng class', `#include <iostream>
using namespace std;

class Stack {
    int arr[10];
    int top;
public:
    Stack() { top = -1; }
    bool isEmpty() { return top == -1; }
    void push(int x) { arr[++top] = x; }
    int pop() { return arr[top--]; }
};

int main() {
    Stack s;
    int n;
    cin >> n;
    while (n > 0) {
        s.push(n % 2);
        n = n / 2;
    }
    while (!s.isEmpty()) cout << s.pop();
    return 0;
}`, '13'],
  ['Hàm đệ quy', `#include <iostream>
using namespace std;

int fib(int n) {
    if (n <= 2) return 1;
    return fib(n - 1) + fib(n - 2);
}

int main() {
    cout << fib(5);
    return 0;
}`],
  ['Đồ thị và BFS', `#include <iostream>
#include <queue>
using namespace std;

int adj[5][5] = {
    {0, 1, 1, 0, 0},
    {1, 0, 0, 1, 0},
    {1, 0, 0, 1, 1},
    {0, 1, 1, 0, 1},
    {0, 0, 1, 1, 0}
};
bool visited[5];

void bfs(int s) {
    queue<int> q;
    q.push(s);
    visited[s] = true;
    while (!q.empty()) {
        int u = q.front();
        q.pop();
        cout << u << " ";
        for (int v = 0; v < 5; v++)
            if (adj[u][v] == 1 && !visited[v]) {
                visited[v] = true;
                q.push(v);
            }
    }
}

int main() {
    bfs(0);
    return 0;
}`],
];
const simMy = () => S.study[stC]?.sim || { code: SIMTPL[0][1], in: '' }, simKeep = (code, inp) => { stx(stC).sim = { code: code.slice(0, 20000), in: inp.slice(0, 4000) }; clearTimeout(simSave); simSave = setTimeout(save, 400); };
/* Đoán hình phụ hợp với code tự nhập: [mã, tên nút, bật sẵn, hình]. Người dùng bật tắt được. */
function simAuto(R) {
  const A = [], fs = Object.values(R.P.fns).flat(), rec = fs.filter(f => f.rec && f.name !== 'main').map(f => f.name), n = R.calls.filter(c => rec.includes(c.fn)).length, src = R.src, I = SIMV.read(R.P), D = SIMV.arrs(R), last = R.steps.at(-1), one = D.filter(d => d.d === 1);
  if (rec.length && n > 1 && n <= 90) A.push(['calls', 'Cây gọi hàm', ![...R.P.types.values()].some(t => SIMV.nodeT(t)), { k: 'calls', fn: new RegExp(`^(${rec.join('|')})$`) }]);
  const q = D.find(d => d.d === 2 && d.n === d.m && d.n > 1); if (q) {
    const T = [...(R.tc.get(q.id) || [])].map(o => o - q.o), N = Math.min(q.n, Math.max(0, ...T.map(o => Math.max(Math.floor(o / q.n), o % q.n))) + 1), H = last.H.get(q.id)?.vals || [], g = re => one.find(d => re.test(d.name))?.name, at = (i, j) => H[q.o + i * q.n + j];
    if (N > 1 && N <= 12) { let dir = 0, w = 0; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { if (at(i, j) !== at(j, i)) dir = 1; if (Math.abs(at(i, j)) > 1) w = 1; } A.push(['graph', 'Vẽ ma trận thành đồ thị', /visit|\bvis\b|bfs|dfs|dijkstra|prim|kruskal|adj|graph|daxet|dinh/i.test(src), { k: 'graph', adj: q.name, P: Array.from({ length: N }, (_, i) => [130 + 100 * Math.sin(i / N * 2 * Math.PI), 128 - 100 * Math.cos(i / N * 2 * Math.PI)]), vis: g(/visit|^vis|daxet|seen|mark/i), d: g(/^(d|dist|distance|khoangcach)$/i), cur: 'u', to: 'v', w, dir }]); }
  }
  const num = one.filter(d => d.num); if (num[0] && /2\s*\*\s*\w+\s*\+|\w+\s*\*\s*2\s*\+/.test(src)) A.push(['heap', 'Vẽ mảng thành cây', /heap|vun/i.test(src), { k: 'heap', a: num[0].name }]); if (num[0]) A.push(['bars', 'Vẽ cột', !!I.sorty]); return A;
}
const simOn = a => simOpt[a[0]] ?? a[2], simMyCfg = A => ({ views: A.filter(a => a[3] && simOn(a)).map(a => ({ ...a[3] })), bars: A.some(a => a[0] === 'bars' && simOn(a)) });
function simEdit() {
  const M = simMy(); if (SM?.my && SM.c === stC) return `${simHead('Code của bạn', 'Bấm Chạy, hoặc dùng phím mũi tên để đi từng bước', btn('simed', 'Sửa code', 'pill dark'))}<div class="simp my"><section class="glass block siml">${SM.opt.length ? `<div class="chips simop">${SM.opt.map(a => btn('simopt', a[1], simOn(a) ? 'on' : '', a[0], `aria-pressed="${!!simOn(a)}"`)).join('')}</div>` : ''}${simBody(SIMLG)}</section>${simSide()}</div>`;
  return `${simHead('Tự nhập code', 'Dán code C hoặc C++, app vẽ từng bước', `<button type="submit" form="simf" class="pill dark">Chạy từng bước ${ico(I.go)}</button>`)}
  <form class="simed" id="simf" data-f="simrun"><section class="glass block sime"><p class="err2" role="alert">${esc(simEr?.msg || '')}</p><div class="ta"><pre aria-hidden="true"></pre><textarea name="code" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="Code C hoặc C++" maxlength="20000" wrap="off">${esc(M.code)}</textarea></div></section>
  <aside class="scr" data-t="simas"><section class="glass block"><h2>Dữ liệu nhập</h2><p>Chỉ cần khi code có cin hoặc scanf.</p><textarea name="in" rows="3" spellcheck="false" aria-label="Dữ liệu nhập" maxlength="4000" placeholder="Ví dụ: 5 1 2 3 4 5">${esc(M.in)}</textarea></section>
  <section class="glass block"><h2>Code mẫu để thử</h2><div class="toc">${SIMTPL.map((t, i) => btn('simtpl', t[0], '', i)).join('')}</div></section>
  <section class="glass block"><h2>App hiểu những gì</h2><p>Code chạy ngay trên máy bạn, không cần AI và không gửi đi đâu.</p><ul class="simul"><li>Mảng, chuỗi, con trỏ, struct, class, template đơn giản, đệ quy.</li><li>new, delete, malloc, free, printf, scanf, cout, cin.</li><li>string, vector, stack, queue, priority_queue, pair, sort, swap.</li></ul><p class="note">Chưa có map, set, kế thừa, nạp chồng toán tử, hàm lambda, đọc tệp. Gặp chỗ chưa hiểu, app báo ở dòng nào.</p></section></aside></form>`;
}
function simGut() { const t = $('.simed .ta textarea'), g = $('.simed .ta pre'); if (!t) return; const n = t.value.split('\n').length, b = simEr?.line; g.innerHTML = Array.from({ length: n }, (_, i) => i + 1 === b ? `<b>${i + 1}</b>` : i + 1).join('\n'); g.scrollTop = t.scrollTop; }
function simRun(code, inp) {
  simKeep(code, inp); const R = CPP.run(code, { input: inp, max: 3000 }); SM = null;
  if (R.err && R.steps.length < 2) { simEr = { line: R.err.line, msg: `Dòng ${R.err.line}: ${R.err.msg}.` }; render(); const t = $('.simed .ta textarea'), L = t.value.split('\n'), a = L.slice(0, R.err.line - 1).reduce((s, l) => s + l.length + 1, 0); t.focus({ preventScroll: true }); t.setSelectionRange(a, a + (L[R.err.line - 1] || '').length); t.scrollTop = Math.max(0, (R.err.line - 6) * 21); simGut(); return; }
  simEr = null; simOpt = {}; const opt = simAuto(R); if (R.err && !R.steps.at(-1).err) R.steps.push({ ...R.steps.at(-1), msg: R.err.msg, err: 1, rd: [], wd: [] }); SM = { key: 'my', my: 1, c: stC, code, R, opt, Z: SIMV.prep(R, simMyCfg(opt)), i: 0, play: false }; render();
}

/* ===== So các thuật toán trên cùng một dãy ===== */
let simCv = '64, 25, 12, 22, 11, 90, 34, 5';
const SIMSETS = [['Dãy bất kỳ', '64, 25, 12, 22, 11, 90, 34, 5'], ['Đã xếp sẵn', '1, 2, 3, 4, 5, 6, 7, 8'], ['Xếp ngược', '8, 7, 6, 5, 4, 3, 2, 1'], ['Nhiều số trùng', '3, 1, 3, 2, 1, 3, 2, 1'], ['Gần đúng thứ tự', '1, 2, 4, 3, 5, 6, 8, 7'], ['16 số', '42, 7, 88, 15, 63, 29, 94, 3, 51, 76, 20, 38, 69, 11, 57, 84']];
function simCmp() {
  const D = STUDY.c[stC].sims.filter(x => x.cmp).map(x => { const r = CPP.run(simFill({ ...x, in: x.in.map(f => ({ ...f, max: 16 })) }, { ...simVals(x), A: simCv })[0], { ann: 1, max: 9000 }).steps.at(-1); return [x, r.cmp, r.wr]; }), m = Math.max(1, ...D.flatMap(d => [d[1], d[2]])), best = k => Math.min(...D.map(d => d[k]));
  return `${simHead('So sánh sắp xếp', 'Cùng một dãy, đếm số lần so sánh và số lần ghi')}<div class="scr"><section class="glass block simcp"><form class="simin" data-f="simcmp"><label>Dữ liệu<select data-simset><option value="">Tự nhập</option>${SIMSETS.map((s, i) => `<option value="${i}"${s[1] === simCv ? ' selected' : ''}>${s[0]}</option>`).join('')}</select></label><label class="arr">Dãy số<input name="A" value="${esc(simCv)}" autocomplete="off"></label><button class="pill dark">So sánh</button></form><p class="err2" role="alert"></p>
  <table><thead><tr><th>Thuật toán</th><th>Số lần so sánh</th><th>Số lần ghi</th></tr></thead><tbody>${D.map(([x, a, b]) => `<tr><th><a href="#practice/${stC}/sim/${x.id}">${esc(x.n)}</a></th>${[[a, 1], [b, 2]].map(([v, k]) => `<td><i style="width:${Math.max(1, v / m * 66)}%" class="k${k}"></i><b>${v}</b>${v === best(k) ? '<small>ít nhất</small>' : ''}</td>`).join('')}</tr>`).join('')}</tbody></table><p class="note">Đếm trên phần tử của mảng, tính cả mảng phụ. Mỗi lần đổi chỗ là hai lần ghi.</p></section></div>`;
}

/* ===== Nối với app ===== */
VS.practice.sim = simPage;
Object.assign(AY, {
  sim(v) { if (!SM?.Z) return; const n = SM.R.steps.length; if (v === 'play') { if (SM.play) { simStop(); return simShow(0); } if (SM.i >= n - 1) SM.i = -1; SM.play = true; return simTick(); } simStop(); simTo(v === 'home' ? 0 : v === 'end' ? n - 1 : SM.i + (v === 'next' ? 1 : -1), v === 'home' || v === 'end' ? 0 : undefined); },
  simsp(v) { simSp = +v; $$('[data-a=simsp]').forEach(b => { const on = +b.dataset.v === simSp; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); if (SM?.play) simTick(); },
  simrnd() {
    const x = simGet(stC, seen), V = simVals(x); let A = []; for (const f of x.in) if (f.t === 'arr') { const n = Math.min(f.max, f.rn || 7), lo = Math.max(f.lo ?? 1, 1), hi = Math.min(f.hi ?? 99, 99), P = []; while (P.length < n) { const v = lo + Math.floor(Math.random() * (hi - lo + 1)); if (!P.includes(v) || hi - lo < n) P.push(v); } if (f.ops) { let c = 0; P.forEach((v, i) => { if (c && Math.random() < .4) { P[i] = 0; c--; } else c++; }); } if (f.sort) P.sort((a, b) => a - b); V[f.k] = P.join(', '); A = P; }
    /* Ô phụ (số cần tìm, nút cần xóa, vị trí) phải hợp với dãy mới. */
    const any = L => L[Math.floor(Math.random() * L.length)], N = x.in.filter(f => f.t === 'num'); for (const f of N) if (/tìm|xóa|sau nút/i.test(enRaw(f, 'n'))) V[f.k] = String(any(A)); if (simFill(x, V)[1]) for (const f of N) { const o = V[f.k]; for (const v of [...A.map((_, i) => i).sort(() => Math.random() - .5), ...A]) { V[f.k] = String(v); if (!simFill(x, V)[1]) break; } if (!simFill(x, V)[1]) break; V[f.k] = o; }
    simV[x.id] = V; keep(); $('[data-a=simrnd]')?.focus({ preventScroll: true });
  },
  simfork() { stx(stC).sim = { code: CPP.strip(SM.code), in: '' }; save(); SM = null; simEr = null; mTo(`#practice/${stC}/sim/code`); },
  simcopy() { navigator.clipboard?.writeText(CPP.strip(SM.code)).then(() => toast('Đã chép code.'), () => toast('Trình duyệt không cho chép. Bôi đen code rồi bấm Ctrl+C.')); },
  simed() { SM = null; simEr = null; render(); $('.simed .ta textarea')?.focus({ preventScroll: true }); }, simtpl(i) { simKeep(SIMTPL[i][1], SIMTPL[i][2] || ''); simEr = null; keep(); },
  simopt(k) { const a = SM.opt.find(a => a[0] === k); simOpt[k] = !simOn(a); SM.Z = SIMV.prep(SM.R, simMyCfg(SM.opt)); keep(); $(`[data-a=simopt][data-v=${k}]`)?.focus({ preventScroll: true }); },
});
Object.assign(FY, {
  simin(f, d) { const x = simGet(stC, seen), V = Object.fromEntries(x.in.map(f => [f.k, d.get(f.k)])), er = simFill(x, V)[1]; $('.siml .err2').textContent = er; if (er) return; simV[x.id] = V; keep(); },
  simrun(f, d) { simRun(d.get('code'), d.get('in')); },
  simcmp(f, d) { const er = simCheck({ n: 'Dãy số', t: 'arr', min: 2, max: 16 }, d.get('A'))[1]; $('.simcp .err2').textContent = er; if (er) return; simCv = simNums(d.get('A')).join(', '); keep(); },
});
addEventListener('change', e => {
  if (e.target.value === '') return; if (e.target.matches?.('[data-simcase]')) { const x = simGet(stC, seen); simV[x.id] = { ...x.cases[e.target.value][1] }; keep(); $('[data-simcase]')?.focus({ preventScroll: true }); } else if (e.target.matches?.('[data-simset]')) { simCv = SIMSETS[e.target.value][1]; keep(); $('[data-simset]')?.focus({ preventScroll: true }); }
});
addEventListener('input', e => { if (e.target.name === 'simi') { simStop(); simTo(+e.target.value, 0); } else if (e.target.closest?.('.simed')) { const f = $('#simf'); simKeep(f.elements.code.value, f.elements.in.value); if (simEr) { simEr = null; $('.sime .err2').textContent = ''; } simGut(); } });
addEventListener('scroll', e => { if (e.target.matches?.('.simed .ta textarea')) $('.simed .ta pre').scrollTop = e.target.scrollTop; }, true);
addEventListener('resize', () => { if (stX === 'sim' && simPen) simFit(); });
addEventListener('keydown', e => {
  if (view !== 'practice' || stX !== 'sim' || $('#dlg').open) return;
  if (e.target.matches?.('.simed .ta textarea')) { if (e.key === 'Tab' && !e.shiftKey && !e.ctrlKey && !e.altKey) { e.preventDefault(); e.target.setRangeText('    ', e.target.selectionStart, e.target.selectionEnd, 'end'); e.target.dispatchEvent(new Event('input', { bubbles: true })); } else if (e.key === 'Enter' && e.ctrlKey) { e.preventDefault(); $('#simf').requestSubmit(); } return; }
  if (!SM?.Z || !simPen || e.ctrlKey || e.metaKey || e.altKey || /TEXTAREA|SELECT/.test(e.target.tagName) || e.target.tagName === 'INPUT' && e.target.type !== 'range') return;
  const k = { ArrowLeft: 'back', ArrowRight: 'next', ' ': 'play', Home: 'home', End: 'end' }[e.key]; if (!k || k === 'play' && e.target.tagName === 'BUTTON') return; e.preventDefault(); AY.sim(k);
});
