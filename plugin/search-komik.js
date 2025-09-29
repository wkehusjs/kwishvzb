const axios = require('axios');

const bacaKomik = {
  api: {
    base: 'https://omikbkversialter.click',
    endpoints: {
      search: (keyword, paged = 1) => `page=search&search=${encodeURIComponent(keyword)}&paged=${paged}`,
      latest: () => 'page=latest',
      rekomendasi: () => 'page=rekomendasi',
      filter: params => {
        const query = new URLSearchParams();
        query.set('page', 'filter');
        if (params.type) query.set('type', params.type);
        if (params.status) query.set('status', params.status);
        (params.genre || []).forEach(g => query.append('genre[]', g));
        (params.content || []).forEach(c => query.append('content[]', c));
        (params.demographic || []).forEach(d => query.append('demographic[]', d));
        (params.theme || []).forEach(t => query.append('theme[]', t));
        return query.toString();
      },
      detail: id => `page=manga&id=${id}`,
      chapter: id => `page=chapter&id=${id}`
    }
  },

  headers: {
    'user-agent': 'Postify/1.0.0',
    Connection: 'Keep-Alive',
    'accept-encoding': 'gzip'
  },

  parse: url => {
    try {
      const full = new URL(url);
      const params = new URLSearchParams(full.search);
      const page = params.get('page');
      const id = params.get('id');
      return (page && id) ? { page, id } : null;
    } catch {
      return null;
    }
  },

  search: async (keyword = 'Love', paged = 1) => {
    if (typeof keyword !== 'string' || !keyword.trim()) return { success: false, code: 400, result: { error: 'Keyword kosong' } };
    if (!Number.isInteger(paged) || paged < 1) return { success: false, code: 400, result: { error: `Page harus angka > 0.` } };

    const url = `${bacaKomik.api.base}/?${bacaKomik.api.endpoints.search(keyword, paged)}`;
    try {
      const response = await axios.get(url, { headers: bacaKomik.headers, timeout: 8000 });
      if (!Array.isArray(response.data) || response.data.length === 0) return { success: false, code: 204, result: { error: 'Tidak ada hasil' } };
      const result = response.data.map(item => ({
        title: item.title || '', url: item.url || '', image: item.img || '', type: item.type || '',
        score: parseFloat(item.score) || 0, genres: item.genre || [], chapter: item.chapter || ''
      }));
      return { success: true, code: 200, result: { query: keyword, paged, total: result.length, data: result } };
    } catch (err) {
      return { success: false, code: err.response?.status || 500, result: { error: 'Gagal mengambil data.' } };
    }
  },

  latest: async () => {
    const url = `${bacaKomik.api.base}/?${bacaKomik.api.endpoints.latest()}`;
    try {
      const response = await axios.get(url, { headers: bacaKomik.headers, timeout: 8000 });
      if (!Array.isArray(response.data)) return { success: false, code: 204, result: { error: 'Kosong' } };
      const result = response.data.map(item => ({
        title: item.title || '', url: item.url || '', image: item.img || '', type: item.type || '',
        views: item.views || 0, score: parseFloat(item.score) || 0, status: item.status || '',
        colorized: item.colorized === '1', latestChapter: { chapter: item.data?.chapter || '', url: item.data?.url || '', time: item.data?.time || '' }
      }));
      return { success: true, code: 200, result: { total: result.length, data: result } };
    } catch (err) {
      return { success: false, code: err.response?.status || 500, result: { error: 'Gagal fetch data.' } };
    }
  },

  rekomendasi: async () => {
    const url = `${bacaKomik.api.base}/?${bacaKomik.api.endpoints.rekomendasi()}`;
    try {
      const response = await axios.get(url, { headers: bacaKomik.headers, timeout: 8000 });
      if (!Array.isArray(response.data)) return { success: false, code: 204, result: { error: 'Tidak ada rekomendasi' } };
      const result = response.data.map(item => ({
        title: item.title || '', url: item.url || '', image: item.img || '', type: item.type || '',
        score: parseFloat(item.score) || 0, status: item.status || '',
        recommendedChapter: { chapter: item.data?.chapter || '', url: item.data?.url || '', time: item.data?.time || '' }
      }));
      return { success: true, code: 200, result: { total: result.length, data: result } };
    } catch (err) {
      return { success: false, code: err.response?.status || 500, result: { error: 'Gagal ambil rekomendasi' } };
    }
  },

  // fungsi lainnya bisa kamu salin dari struktur ini kalau butuh
};

let handler = async (m, { text, command, prefix }) => {
  if (!text) return m.reply(`Gunakan: ${prefix + command} <keyword>`);
  const res = await bacaKomik.search(text);
  if (!res.success) return m.reply(res.result.error);
  const hasil = res.result.data.map((x, i) => `📖 *${x.title}*
🧩 ${x.type} | ⭐ ${x.score}
📍 ${x.url}`).join('\n\n');
  m.reply(`Hasil pencarian komik untuk *${text}*:\n\n${hasil}`);
};

handler.help = ['komik <keyword>'];
handler.tags = ['komik'];
handler.command = ['komik'];

module.exports = handler;
