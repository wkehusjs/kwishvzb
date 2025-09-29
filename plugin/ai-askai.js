let handler = async (m, { text, args, command, prefix }) => {
  if (!global.scrape) return m.reply('❌ Modul scrape belum dimuat.');

  const { askAI, models } = global.scrape;
  const [modelKey, ...promptArr] = text.split('|').map(v => v.trim());
  const prompt = promptArr.join(' ');

  if (!modelKey || !prompt) {
    return m.reply(
      `Contoh: ${prefix + command} Claude 3.5 Sonnet | cara ngoding santai\n\nModel yang tersedia:\n\n` +
      Object.keys(models).join(', ')
    );
  }

  const result = await askAI(prompt, modelKey);
  m.reply(result);
};

handler.help = ['askai <model> | <prompt>'];
handler.tags = ['ai'];
handler.command = ['askai'];

module.exports = handler;