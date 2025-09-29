const axios = require('axios');
const cheerio = require('cheerio');

// Kategori yang tersedia
const categories = {
  downloading: 'downloading',
  mods: 'mods-minecraft-pe',
  maps: 'maps-minecraft-pe',
  textures: 'textures-minecraft-pe',
  shaders: 'textures-minecraft-pe/shaders',
};

// Fungsi scraping dari MCPEDL
async function McpedlSearch(query, page) {
  try {
    const response = await axios.get(`https://mcpedl.org/${categories[query]}/page/${page}/`);
    const $ = cheerio.load(response.data);
    const results = [];

    $('article.post').each((index, element) => {
      const title = $(element).find('h2.entry-title a').text().trim();
      const link = $(element).find('h2.entry-title a').attr('href');
      results.push({ title, link });
    });

    return results;
  } catch (error) {
    console.error('Error scraping MCPEDL:', error);
    return [];
  }
}

// Handler untuk bot
let handler = async (m, { args }) => {
  try {
    let [cat, page] = args;

    if (!cat || !page) {
      return m.reply(`Example: .mcpedl map 2\n\n*Available Categories:*\n${Object.keys(categories).join(', ')}`);
    }

    cat = cat.toLowerCase();
    if (!categories[cat]) {
      return m.reply(`Invalid category.\n\n*Available Categories:*\n${Object.keys(categories).join(', ')}`);
    }

    const data = await McpedlSearch(cat, page);
    if (data.length === 0) return m.reply('Tidak ada hasil ditemukan.');

    let messageText = `📄 Category: ${cat}\n🔢 Page: ${page}\n\n`;
    for (let item of data) {
      messageText += `📛 *Title:* ${item.title}\n🌐 *Link:* ${item.link}\n\n`;
    }

    m.reply(messageText);
  } catch (err) {
    console.error(err);
    m.reply('Terjadi kesalahan saat mengambil data.');
  }
};

handler.command = ['mcpedl'];
handler.tags = ['tools'];
handler.help = ['mcpedl'];

module.exports = handler;