const express = require('express');
const crypto = require('crypto');
const { Chess } = require('chess.js');

const app = express();
app.set('trust proxy', 1);
app.use(express.json());
app.use((req, res, next) => { res.set('Cache-Control', 'no-store'); next(); });
app.use(express.static('public'));          // để giao diện vào public/index.html

const games = new Map();                    // mất khi server khởi động lại
const NAME = { p: 'tot', n: 'ma', b: 'tuong', r: 'xe', q: 'hau', k: 'vua' };
const base = req => `${req.protocol}://${req.get('host')}`;

function newGame() {
  const id = crypto.randomBytes(4).toString('hex');
  games.set(id, new Chess());
  return id;
}
function state(req, id, c) {
  const ply = c.history().length;
  return {
    id, ply, fen: c.fen(), turn: c.turn(), history: c.history(),
    over: c.isGameOver(), checkmate: c.isCheckmate(),
    moves: c.moves({ verbose: true }).map(m => ({ from: m.from, to: m.to, promotion: m.promotion, san: m.san })),
    link: `${base(req)}/g/${id}/xem/${ply}`   // link gửi cho AI
  };
}
function page(req, id, c, note = '') {
  const ply = c.history().length;
  const links = c.moves({ verbose: true }).map(m => {
    const mv = `${m.from}-${m.to}${m.promotion ? '-' + m.promotion : ''}`;
    const url = `${base(req)}/g/${id}/${ply}/${NAME[m.piece]}/${mv}`;
    return `<li><a href="${url}">${m.san}: ${url}</a></li>`;
  }).join('\n');
  const status = c.isCheckmate() ? 'Chiếu hết!' : c.isGameOver() ? 'Hòa.' :
    `Tới lượt ${c.turn() === 'w' ? 'TRẮNG' : 'ĐEN'}${c.inCheck() ? ' (đang bị chiếu)' : ''}.`;
  return `<!doctype html><meta charset="utf-8"><title>Ván ${id} - lượt ${ply}</title>
<p>${note}</p>
<p>Nước vừa đi: ${c.history().at(-1) || 'chưa có'}. ${status}</p>
<pre>${c.ascii()}</pre>
<p>FEN: ${c.fen()}</p>
<p>Lịch sử: ${c.history().join(' ')}</p>
<p>Mở đúng MỘT link để đi một nước (chỉ đi cho phe của bạn):</p>
<ul>${links}</ul>`;
}
function game(req, res) {
  const c = games.get(req.params.id);
  if (!c) res.status(404).send('Không có ván này.');
  return c;
}

// API cho giao diện
app.post('/api/new', (req, res) => {
  const id = newGame();
  res.json(state(req, id, games.get(id)));
});
app.get('/api/:id', (req, res) => {
  const c = game(req, res);
  if (c) res.json(state(req, req.params.id, c));
});
app.post('/api/:id/move', (req, res) => {
  const c = game(req, res);
  if (!c) return;
  const { from, to, promotion } = req.body || {};
  try { c.move({ from, to, promotion }); }
  catch { return res.status(400).json({ error: 'Nước đi không hợp lệ' }); }
  res.json(state(req, req.params.id, c));
});

// Trang chữ cho AI
app.get('/g/:id/xem/:ply', (req, res) => {
  const c = game(req, res);
  if (c) res.send(page(req, req.params.id, c));
});
app.get('/g/:id/:ply/:piece/:mv', (req, res) => {
  const c = game(req, res);
  if (!c) return;
  if (Number(req.params.ply) !== c.history().length)
    return res.send(page(req, req.params.id, c, 'Link cũ, KHÔNG đi nước nào. Đây là bàn cờ mới nhất.'));
  const [from, to, promotion] = req.params.mv.split('-');
  let note;
  try { note = 'Đã đi ' + c.move({ from, to, promotion }).san; }
  catch { note = 'Nước đi không hợp lệ.'; }
  res.send(page(req, req.params.id, c, note));
});

app.listen(process.env.PORT || 3000, '0.0.0.0');
