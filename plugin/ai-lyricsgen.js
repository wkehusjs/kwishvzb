const axios = require('axios')

const types = {
  genre: {
    pop: 'Pop', rock: 'Rock', folk: 'Folk', rap: 'Rap',
    rnb: 'R&B', jazz: 'Jazz', classical: 'Classical',
    electronic: 'Electronic', country: 'Country', blues: 'Blues'
  },
  mood: {
    happy: 'Happy', sad: 'Sad', romantic: 'Romantic', energetic: 'Energetic',
    peaceful: 'Peaceful', melancholic: 'Melancholic', angry: 'Angry',
    hopeful: 'Hopeful', nostalgic: 'Nostalgic', uplifting: 'Uplifting'
  },
  structure: {
    verse_chorus: 'Verse + Chorus',
    verse_chorus_bridge: 'Verse + Chorus + Bridge',
    verse_prechorus_chorus: 'Verse + Pre-Chorus + Chorus',
    verse_chorus_bridge_chorus: 'Verse + Chorus + Bridge + Chorus',
    verse_only: 'Verse Only',
    chorus_only: 'Chorus Only'
  },
  language: {
    en: 'English',
    id: 'Indonesian'
  }
}

const handler = async (m, { args }) => {
  try {
    let [topic, genreKey, moodKey, structureKey, langInput] = args
    if (!topic || !genreKey || !moodKey || !structureKey || !langInput) {
      return m.reply(`Example : .lyricsgen Lirik Genre Mood Struktur Bahasa\n\n*Example Usage :* .lyricsgen Cinta rock melancholic verse_chorus id

Genre :
${Object.keys(types.genre).join(', ')}

Mood :
${Object.keys(types.mood).join(', ')}

Struktur :
${Object.keys(types.structure).join(', ')}

Bahasa :
${Object.keys(types.language).join(', ')}`)
    }

    if (!types.genre[genreKey?.toLowerCase()]) return m.reply(`Genre tidak valid.

Opsi genre :
${Object.keys(types.genre).join(', ')}`)

    if (!types.mood[moodKey?.toLowerCase()]) return m.reply(`Mood tidak valid.

Opsi mood :
${Object.keys(types.mood).join(', ')}`)

    if (!types.structure[structureKey?.toLowerCase()]) return m.reply(`Struktur tidak valid.

Opsi struktur :
${Object.keys(types.structure).join(', ')}`)

    if (!types.language[langInput?.toLowerCase()]) return m.reply(`Bahasa tidak valid.

Opsi bahasa :
${Object.keys(types.language).join(', ')}`)

    let genre = genreKey.toLowerCase()
    let mood = moodKey.toLowerCase()
    let structure = structureKey.toLowerCase()
    let language = langInput.toLowerCase()

    let payload = {
      topic,
      style: genre,
      mood,
      structure: structure.replace(/_/g, '-'),
      language
    }

    let { data } = await axios.post('https://lyricsintosong.ai/api/generate-lyrics', payload, {
      headers: {
        'Content-Type': 'application/json',
        'Origin': 'https://lyricsintosong.ai',
        'Referer': 'https://lyricsintosong.ai/lyrics-generator',
        'User-Agent': 'Mozilla/5.0'
      }
    })

    let { title = 'Untitled', lyrics } = data?.data || {}
    if (!lyrics) throw new Error('Lirik tidak ditemukan.')

    let text = `Judul : ${title}
Topik : ${payload.topic}
Genre : ${types.genre[genre]}
Mood : ${types.mood[mood]}
Struktur : ${types.structure[structure]}
Bahasa : ${types.language[language]}

${lyrics}`

    m.reply(text)
  } catch (e) {
    m.reply(e.message)
  }
}

handler.help = ['lyricsgen <topik> <genre> <mood> <struktur> <bahasa>']
handler.command = ['lyricsgen']
handler.tags = ['ai']

module.exports = handler