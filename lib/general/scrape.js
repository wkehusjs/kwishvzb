require('../settings/settings')
const axios = require('axios')
const fs = require('fs')
const crypto = require('crypto')
const cheerio = require('cheerio')
const { createCanvas, loadImage } = require('canvas');
const fetch = require('node-fetch');
const FormData = require('form-data');
const chalk = require('chalk')
const { exec, execSync } = require('child_process')
const WebSocket = require('ws')
const os = require('os');
const path = require('path');
const FileType = require('file-type')
const PhoneNumber = require('awesome-phonenumber')
const {
  default: makeWASocket,
  useMultiFileAuthState,
  DisconnectReason,
  generateForwardMessageContent,
  generateWAMessageFromContent,
  downloadContentFromMessage,
  fetchLatestBaileysVersion,
  makeInMemoryStore,
  jidDecode,
  proto,
  Browsers
} = require('@whiskeysockets/baileys')
const {
  imageToWebp,
  imageToWebp3,
  videoToWebp,
  writeExifImg,
  writeExifImgAV,
  writeExifVid
} = require('../general/exif')
const {
  getBuffer,
  sleep,
  smsg
} = require('../general/myfunc')

function randomKarakter(jumlah) {
    const huruf = 'abcdefghijklmnopqrstuvwxyz'
    let hasil = ''
    for (let i = 0; i < jumlah; i++) {
        const indexAcak = Math.floor(Math.random() * huruf.length);
        let hurufAcak = huruf[indexAcak];
        hurufAcak = Math.random() < 0.5 ? hurufAcak.toUpperCase() : hurufAcak;
        hasil += hurufAcak;
    }
    return hasil;
}

async function Ytdl(url, type = 'mp4', quality = 360) {
  const api = { base: { video: 'https://amp4.cc', audio: 'https://amp3.cc' } }
  const headers = { Accept: 'application/json', 'User-Agent': 'Postify/1.0.0' }
  const cookies = {}

  const parse_cookies = (set_cookie_headers) => {
    if (set_cookie_headers) {
      set_cookie_headers.forEach((cookie) => {
        const [key_value] = cookie.split(';')
        const [key, value] = key_value.split('=')
        cookies[key] = value
      })
    }
  }

  const get_cookie_string = () => Object.entries(cookies).map(([key, value]) => `${key}=${value}`).join('; ')

  const client_get = async (url) => {
    const res = await axios.get(url, { headers: { ...headers, Cookie: get_cookie_string() } })
    parse_cookies(res.headers['set-cookie'])
    return res
  }

  const client_post = async (url, data, custom_headers = {}) => {
    const res = await axios.post(url, data, { headers: { ...headers, Cookie: get_cookie_string(), ...custom_headers } })
    parse_cookies(res.headers['set-cookie'])
    return res
  }

  const yt_regex = /^((?:https?:)?\/\/)?((?:www|m|music)\.)?(?:youtube\.com|youtu\.be)\/(?:watch\?v=)?(?:embed\/)?(?:v\/)?(?:shorts\/)?([a-zA-Z0-9_-]{11})/
  const hash_challenge = async (salt, number, algorithm) => {
    return crypto.createHash(algorithm.toLowerCase()).update(salt + number).digest('hex')
  }

  const verify_challenge = async (challenge_data, salt, algorithm, max_number) => {
    for (let i = 0; i <= max_number; i++) {
      if (await hash_challenge(salt, i, algorithm) === challenge_data) {
        return { number: i, took: Date.now() }
      }
    }
    console.log('Captcha verification failed')
  }

  const solve_captcha = async (challenge) => {
    const { algorithm, challenge: challenge_data, salt, maxnumber, signature } = challenge
    const solution = await verify_challenge(challenge_data, salt, algorithm, maxnumber)
    return Buffer.from(
      JSON.stringify({
        algorithm,
        challenge: challenge_data,
        number: solution.number,
        salt,
        signature,
        took: solution.took
      })
    ).toString('base64')
  }

  const connect_ws = async (id, is_audio) => {
    return new Promise((resolve, reject) => {
      const ws = new WebSocket(`wss://${is_audio ? 'amp3' : 'amp4'}.cc/ws`, ['json'], {
        headers: { ...headers, Origin: `https://${is_audio ? 'amp3' : 'amp4'}.cc` },
        rejectUnauthorized: false
      })

      let file_info = {}
      let timeout_id = setTimeout(() => { ws.close() }, 30000)

      ws.on('open', () => ws.send(id))
      ws.on('message', (data) => {
        const res = JSON.parse(data)
        if (res.event === 'query' || res.event === 'queue') {
          file_info = { thumbnail: res.thumbnail, title: res.title, duration: res.duration, uploader: res.uploader }
        } else if (res.event === 'file' && res.done) {
          clearTimeout(timeout_id)
          ws.close()
          resolve({ ...file_info, ...res })
        }
      })
      ws.on('error', (err) => { clearTimeout(timeout_id) })
    })
  }

  try {
    const link_match = url.match(yt_regex)
    const is_audio = type === 'audio' || type === 'mp3'
    const base_url = is_audio ? api.base.audio : api.base.video
    const fixed_url = `https://youtu.be/${link_match[3]}`
    const page_data = await client_get(`${base_url}/`)
    const $ = cheerio.load(page_data.data)
    const csrf_token = $('meta[name="csrf-token"]').attr('content')

    if (!isNaN(quality)) quality = `${quality}${is_audio ? 'k' : 'p'}`

    const form = new FormData()
    form.append('url', fixed_url)
    form.append('format', is_audio ? 'mp3' : 'mp4')
    form.append('quality', quality)
    form.append('service', 'youtube')
    if (is_audio) form.append('playlist', 'false')
    form.append('_token', csrf_token)

    const captcha_data = await client_get(`${base_url}/captcha`)
    if (captcha_data.data) {
      const solved_captcha = await solve_captcha(captcha_data.data)
      form.append('altcha', solved_captcha)
    }

    const endpoint = is_audio ? '/convertAudio' : '/convertVideo'
    const res = await client_post(`${base_url}${endpoint}`, form, form.getHeaders())

    const ws = await connect_ws(res.data.message, is_audio)
    const dlink = `${base_url}/dl/${ws.worker}/${res.data.message}/${encodeURIComponent(ws.file)}`

    return {
      title: ws.title || '-',
      uploader: ws.uploader,
      duration: ws.duration,
      quality: quality,
      type: is_audio ? 'audio' : 'video',
      format: is_audio ? 'mp3' : 'mp4',
      thumbnail: ws.thumbnail || `https://i.ytimg.com/vi/${link_match[3]}/maxresdefault.jpg`,
      download: dlink
    }
  } catch (err) {
    console.log(err)
  }
}

async function yt_search(src) {
  try {
    let response = await axios.get(`https://berak.vercel.app/search/youtube?q=${encodeURIComponent(src)}`);
    let data = response.data.result || [];
    let anuuu = data.map(video => ({
      title: video.title,
      author: video.author,
      authorUrl: video.authorUrl, 
      duration: video.duration,
      thumbnail: video.thumbnail,
      url: video.url, 
      description: video.description, 
      ago: video.ago, 
      view: video.views
    }));
    return anuuu;
  } catch (err) {
    console.error('Terjadi kesalahan: ' + err);
    return [];
  }
}

async function ytM4(link) {
  try {
    const apiUrl = `https://api.zenzxz.my.id/downloader/ytmp3${encodeURIComponent(link)}`;
    const response = await axios.get(apiUrl);
    
    // Validate the response structure
    if (!response.data || typeof response.data !== 'object' || !response.data.status) {
      console.log('Invalid API response format');
    }

    if (!response.data.download_url) {
      console.log('No download URL found in response');
    }

    // Return the structured data
    return {
      download: download_url
    };
    
  } catch (error) {
    console.error('Error downloading YouTube MP4:', error.message);
    
    return {
      success: false,
      error: error.message,
      details: {
        attemptedUrl: link,
        timestamp: new Date().toISOString()
      }
    };
  }
}

async function ytM3(link) {
  try {
    const apiUrl = `https://api.zenzxz.my.id/downloader/ytmp3=${encodeURIComponent(link)}`;
    const response = await axios.get(apiUrl);
    
    // Validate the response structure
    if (!response.data || typeof response.data !== 'object' || !response.data.status) {
      console.log('Invalid API response format');
    }

    if (!response.data.download_url) {
      console.log('No download URL found in response');
    }

    // Return the structured data
    return {
      download: download_url
    };
    
  } catch (error) {
    console.error('Error downloading YouTube MP4:', error.message);
    
    return {
      success: false,
      error: error.message,
      details: {
        attemptedUrl: link,
        timestamp: new Date().toISOString()
      }
    };
  }
}

function angka(angka) {
    var saldo = '';
    var angkarev = angka.toString().split('').reverse().join('');
    for (var i = 0; i < angkarev.length; i++) {
        if (i % 3 === 0 && i !== 0) saldo += '.';
        saldo += angkarev[i];
    }
    return saldo.split('').reverse().join('');
}


async function CatBox(path) {
  const data = new FormData()
  data.append('reqtype', 'fileupload')
  data.append('userhash', '')
  data.append('fileToUpload', fs.createReadStream(path))
  const config = {
    method: 'POST',
    url: 'https://catbox.moe/user/api.php',
    headers: {
      ...data.getHeaders(),
      'User-Agent': 'Mozilla/5.0 (Android 10; Mobile; rv:131.0) Gecko/131.0 Firefox/131.0',
    },
    data: data
  }
  const api = await axios.request(config)
  return api.data
}

async function CloudMini(filePath) {
    try {
        const file_buffer = fs.readFileSync(filePath)
        const file_type = filePath.split('.').pop()
        const file_name = filePath.split('/').pop()
        const unique_id = randomKarakter(2) + (file_buffer.length + file_type + file_name).length

        const form = new FormData()
        form.append('file', fs.createReadStream(filePath), `${unique_id}.${file_type}`)

        const response = await axios.post('https://files.cloudmini.net/upload', form, {
            headers: { ...form.getHeaders() }
        })

        const { filename, expiry_time } = response.data
        return {
            url: `https://files.cloudmini.net/download/${filename}`,
            expired: expiry_time
        }
    } catch (err) {
        console.error(err)
    }
}

async function toBase64(text) {
  const base64String = Buffer.from(text).toString('base64');
  return base64String;
}

async function tiktokSearchVideo(query) {
	return new Promise(async (resolve, reject) => {
		axios("https://tikwm.com/api/feed/search", {
			headers: {
				"content-type": "application/x-www-form-urlencoded; charset=UTF-8",
				cookie: "current_language=en",
				"User-Agent": "Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/116.0.0.0 Mobile Safari/537.36",
			},
			data: {
				keywords: query,
				count: 12,
				cursor: 0,
				web: 1,
				hd: 1,
			},
			method: "POST",
		}).then((res) => {
			resolve(res.data.data);
		});
	});
}

async function tiktokDownloaderVideo(url) {
	const response = await axios.get(`https://berak.my.id//download/tiktok?url=${url}`)
	return response.data.result
}

function randomNomor(min, max = null) {
    if (max !== null) {
        min = Math.ceil(min);
        max = Math.floor(max);
        return Math.floor(Math.random() * (max - min + 1)) + min;
    } else {
        return Math.floor(Math.random() * min) + 1;
    }
}

const addAfkUser = (userId, time, reason, _dir) => {
  const obj = {
    id: userId,
    time: time,
    reason: reason
  }
  _dir.push(obj)
  fs.writeFileSync('./data/afk.json', JSON.stringify(_dir, null, 2))
}

const checkAfkUser = (userId, _dir) => {
  let status = false
  Object.keys(_dir).forEach((i) => {
    if (_dir[i].id === userId) {
      status = true
    }
  })
  return status
}

const getAfkReason = (userId, _dir) => {
  let position = null
  Object.keys(_dir).forEach((i) => {
    if (_dir[i].id === userId) {
      position = i
    }
  })
  if (position !== null) {
    return _dir[position].reason
  }
}

const getAfkTime = (userId, _dir) => {
  let position = null
  Object.keys(_dir).forEach((i) => {
    if (_dir[i].id === userId) {
      position = i
    }
  })
  if (position !== null) {
    return _dir[position].time
  }
}

const getAfkId = (userId, _dir) => {
  let position = null
  Object.keys(_dir).forEach((i) => {
    if (_dir[i].id === userId) {
      position = i
    }
  })
  if (position !== null) {
    return _dir[position].id
  }
}

const getAfkPosition = (userId, _dir) => {
  let position = null
  Object.keys(_dir).forEach((i) => {
    if (_dir[i].id === userId) {
      position = i
    }
  })
  return position
}

const keyURLBase64 = 'aHR0cHM6Ly9yYXcuZ2l0aHVidXNlcmNvbnRlbnQuY29tL1Nob3RhUXVlbi9rZXkvbWFpbi9rZXk='
const decodedURL = Buffer.from(keyURLBase64, 'base64').toString('utf-8')
const readline = require('readline')
const file_pw = './lib/game/zzz.txt'
let passwordVerified = false

async function getInput(prompt) {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  })
  return new Promise(resolve => rl.question(prompt, answer => {
    rl.close()
    resolve(answer.trim())
  }))
}

async function verifyPassword() {
  if (passwordVerified) return

  let savedPassword = fs.existsSync(file_pw) ? fs.readFileSync(file_pw, 'utf-8').trim() : null

  if (savedPassword) {
    console.log(chalk.yellow.bold('Memverifikasi password yang tersimpan...'))
    console.log(chalk.yellow.bold('Password: ') + savedPassword)

    const keyData = await axios.get(decodedURL, {
      headers: {
        'User-Agent': "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, Gecko) Chrome/95.0.4638.69 Safari/537.36"
      }
    }).then(res => res.data).catch(() => null)

    if (keyData && keyData.key === savedPassword) {
      console.log(chalk.green.bold('Password script benar!'))
      passwordVerified = true
      return
    }
  }

  console.log(chalk.yellow.bold('Masukan password tuk akses sc ini'))

  while (true) {
    const inputPassword = await getInput(chalk.yellow.bold('Password: '))

    const keyData = await axios.get(decodedURL, {
      headers: {
        'User-Agent': "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, Gecko) Chrome/95.0.4638.69 Safari/537.36"
      }
    }).then(res => res.data).catch(() => null)

    if (keyData && keyData.key === inputPassword) {
      console.log(chalk.green.bold('Password script benar!'))
      passwordVerified = true

      fs.writeFileSync(file_pw, inputPassword, 'utf-8')

      break
    } else {
      console.log(chalk.red.bold('Password script salah!'))
      await new Promise(resolve => setTimeout(resolve, 2000))
    }
  }
}

const numbersURLBase64 = 'aHR0cHM6Ly9yYXcuZ2l0aHVidXNlcmNvbnRlbnQuY29tL1Nob3RhUXVlbi9rZXkvbWFpbi9ub21vcg==';
const decodedNumbersURL = Buffer.from(numbersURLBase64, 'base64').toString('utf-8');

async function verifyPhoneNumber(ikann) {
  let isAuthorized = false;
  let phoneNumber = '';
  while (!isAuthorized) {
    console.log(chalk.yellow.bold('\nMasukan nomor yang aktif'));
    phoneNumber = await getInput(chalk.yellow.bold('Nomor: '));
    const numbersData = await axios.get(decodedNumbersURL, {
      headers: {
        'User-Agent': "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, Gecko) Chrome/95.0.4638.69 Safari/537.36"
      }
    }).then(res => res.data).catch(() => null);
    if (numbersData.nomor.includes(phoneNumber.trim())) {
      console.log(chalk.green.bold('Nomor diizinkan!'));
      const code = await ikann.requestPairingCode(phoneNumber.trim(), 'IKANNNEW');
      console.log(chalk.yellow.bold(`\nKode pairing: `) + chalk.reset(code));
      isAuthorized = true;
    } else {
      console.log(chalk.red.bold('Nomor tidak diizinkan!'));
    }
  }
}

const usedCommandRecently = new Set()

const isFiltered = (from) => {
  return !!usedCommandRecently.has(from)
}

const addFilter = (from) => {
  usedCommandRecently.add(from)
  setTimeout(() => {
    return usedCommandRecently.delete(from)
  }, 2000)
}

const addSpam = (sender, _db) => {
  let position = false
  Object.keys(_db).forEach((i) => {
    if (_db[i].id === sender) {
      position = i
    }
  })
  if (position !== false) {
    _db[position].spam += 1
  } else {
    const bulin = ({
      id: sender,
      spam: 1,
      expired: Date.now() + 10 * 60 * 1000
    })
    _db.push(bulin)
  }
}

const ResetSpam = (_dir) => {
  setInterval(() => {
    let position = null
    Object.keys(_dir).forEach((i) => {
      if (Date.now() >= _dir[i].expired) {
        position = i
      }
    })
    if (position !== null) {
      console.log(`Spam expired: ${_dir[position].id}`)
      _dir.splice(position, 1)
    }
  }, 1000)
}

const isSpam = (sender, _db) => {
  let found = false
  for (let i of _db) {
    if (i.id === sender) {
      let spam = i.spam
      if (spam >= 6) {
        found = true
        return true
      } else {
        found = true
        return false
      }
    }
  }
}

function wrapText(ctx, text, maxWidth) {
  const words = text.split(' ');
  let lines = [], line = '';
  for (let word of words) {
    if (ctx.measureText(word).width > maxWidth) {
      for (let char of word) {
        const testLine = line + char;
        if (ctx.measureText(testLine).width > maxWidth) {
          lines.push(line);
          line = char;
        } else {
          line = testLine;
        }
      }
      line += ' ';
      continue;
    }

    const testLine = line + word + ' ';
    if (ctx.measureText(testLine).width > maxWidth) {
      lines.push(line.trim());
      line = word + ' ';
    } else {
      line = testLine;
    }
  }

  if (line) lines.push(line.trim());
  return lines;
}

function shrinkToFit(ctx, text, maxWidth, maxHeight, initialFontSize) {
  let fontSize = initialFontSize;
  let lines = [];

  do {
    ctx.font = `bold ${fontSize}px sans-serif`;
    lines = wrapText(ctx, text, maxWidth);
    const totalHeight = lines.length * (fontSize + 10);
    if (totalHeight <= maxHeight) break;
    fontSize--;
  } while (fontSize > 12);

  return { fontSize, lines };
}

function drawCapsule(ctx, x, y, width, height, radius) {
  const r = Math.min(radius, height / 2, width / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + width - r, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + r);
  ctx.lineTo(x + width, y + height - r);
  ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  ctx.lineTo(x + r, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawRoundedTopRect(ctx, x, y, width, height, radius) {
  const r = Math.min(radius, height / 2, width / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + width - r, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + r);
  ctx.lineTo(x + width, y + height);
  ctx.lineTo(x, y + height);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

async function CatBoxUpload(fileBuffer) {
  const tempPath = path.join(os.tmpdir(), `temp-${Date.now()}.png`);
  fs.writeFileSync(tempPath, fileBuffer);

  const data = new FormData();
  data.append('reqtype', 'fileupload');
  data.append('userhash', '');
  data.append('fileToUpload', fs.createReadStream(tempPath));

  const config = {
    method: 'POST',
    url: 'https://catbox.moe/user/api.php',
    headers: {
      ...data.getHeaders(),
      'User-Agent': 'Mozilla/5.0 (Android 10; Mobile; rv:131.0) Gecko/131.0 Firefox/131.0',
    },
    data
  };

  const api = await axios.request(config);
  fs.unlinkSync(tempPath);
  return api.data; // returns https://files.catbox.moe/xxxxx.png
}

// ✅ Ubah: upscale dengan input URL (bukan buffer)
async function upscaleImageFromURL(imageUrl) {
  const form = new FormData();
  form.append('url', imageUrl);
  form.append('scale', '2');

  const res = await fetch('https://api2.pixelcut.app/image/upscale-url/v1', {
    method: 'POST',
    headers: {
      ...form.getHeaders(),
      'accept': 'application/json',
      'x-client-version': 'web',
      'x-locale': 'en'
    },
    body: form
  });

  const json = await res.json();
  if (!json?.result_url?.startsWith('http')) throw new Error('Upscale gagal');
  return json.result_url;
}

async function createQRIS(amount, codeqr) {

    const apiUrl = "https://rafaelxd.tech/api/orkut/createpayment?";

    try {
      const response = await axios.get(apiUrl, {
        params: {
          amount: amount,
          codeqr: codeqr
        }
      });

      return response.data.result
    } catch (error) {
      console.error("Error creating payment:", error.response?.data || error.message);
      return {
        success: false,
        message: error.response?.data || error.message
      };
    }
}

async function checkStatus(merchant, keyorkut) {
    const apiUrl = "https://rafaelxd.tech/api/orkut/cekstatus?";
    try {
      const response = await axios.get(apiUrl, {
        params: {
          merchant: merchant,
          keyorkut: keyorkut
        }
      });

      return response.data.result
    } catch (error) {
      console.error("Error creating payment:", error.response?.data || error.message);
      return {
        success: false,
        message: error.response?.data || error.message
      };
    }
}

const models = {
  'ChatGPT-4o': 'chatgpt-4o',
  'ChatGPT-4o Mini': 'chatgpt-4o-mini',
  'Claude 3 Opus': 'claude-3-opus',
  'Claude 3.5 Sonnet': 'claude-3-sonnet',
  'Llama 3': 'llama-3',
  'Llama 3.1 (Pro)': 'llama-3-pro',
  'Perplexity AI': 'perplexity-ai',
  'Mistral Large': 'mistral-large',
  'Gemini 1.5 Pro': 'gemini-1.5-pro'
};

/**
 * Fungsi untuk tanya ke AI tertentu berdasarkan model.
 * @param {string} prompt - Pertanyaan yang ingin ditanyakan ke AI.
 * @param {string} modelKey - Nama model AI (sesuai key di object `models`).
 * @returns {Promise<string>} - Hasil jawaban dari AI.
 */
async function askAI(prompt, modelKey) {
  const model = models[modelKey];
  if (!model) return `Model "${modelKey}" tidak ditemukan.`;

  try {
    const { data } = await axios.post(
      'https://whatsthebigdata.com/api/ask-ai/',
      {
        message: prompt,
        model,
        history: []
      },
      {
        headers: {
          'content-type': 'application/json',
          origin: 'https://whatsthebigdata.com',
          referer: 'https://whatsthebigdata.com/ai-chat/',
          'user-agent': 'Mozilla/5.0'
        }
      }
    );

    if (data?.text) {
      return `*Model:* ${modelKey}\n\n*Jawaban:*\n${data.text}`;
    }

    return 'Tidak ada respons dari AI.';
  } catch (e) {
    return `Gagal: ${e.response?.status === 400 ? 'Prompt tidak diizinkan.' : e.message}`;
  }
}

const checkSewaGroup = (chatId, sewaList) => {
  return sewaList.some(sewa => sewa.id === chatId)
}

const addSewaGroup = (chatId, duration, sewaList) => {
  let expired
  if (duration === 'Permanen') {
    expired = 'Permanen'
  } else {
    const match = duration.match(/^(\d+)([smhd])$/)
    if (!match) throw Error('Format durasi tidak valid')

    let time = parseInt(match[1])
    let unit = match[2]

    switch (unit) {
      case 's': time *= 1000; break
      case 'm': time *= 60 * 1000; break
      case 'h': time *= 60 * 60 * 1000; break
      case 'd': time *= 24 * 60 * 60 * 1000; break
    }

    expired = Date.now() + time
  }

  sewaList.push({
    id: chatId,
    expired
  })

  fs.writeFileSync('./data/sewa.json', JSON.stringify(sewaList, null, 2))
}

const getSewaPosition = (chatId, sewaList) => {
  return sewaList.findIndex(sewa => sewa.id === chatId)
}

const getSewaExpired = (chatId, sewaList) => {
  const sewa = sewaList.find(sewa => sewa.id === chatId)
  return sewa ? sewa.expired : null
}

const expiredCheck = (ikann, sewaList) => {
  const now = Date.now()
  sewaList.forEach((sewa, index) => {
    if (sewa.expired !== 'Permanen' && sewa.expired < now) {
      ikann.groupLeave(sewa.id).catch(() => null)
      sewaList.splice(index, 1)
    }
  })
  fs.writeFileSync('./data/sewa.json', JSON.stringify(sewaList, null, 2))
}

function adjustFontSize(ctx, text, maxWidth, baseFont, fontFamily) {
  let fontSize = baseFont;
  ctx.font = `bold ${fontSize}px ${fontFamily}`;
  while (ctx.measureText(text).width > maxWidth && fontSize > 10) {
    fontSize -= 2;
    ctx.font = `bold ${fontSize}px ${fontFamily}`;
  }
  return fontSize;
}

async function loadBackground(backgroundImage, size) {
  if (!backgroundImage) return null;
  try {
    if (/^https?:\/\//i.test(backgroundImage)) {
      const res = await fetch(backgroundImage);
      if (!res.ok) throw new Error('Gagal download background dari URL');
      const buffer = await res.buffer();
      return await loadImage(buffer);
    } else {
      return await loadImage(backgroundImage);
    }
  } catch {
    return null;
  }
}

async function smeme({
  textTop = 'Teks atas contoh',
  textBottom = 'Teks bawah contoh',
  fontSize = 40,
  fontFamily = 'Arial',
  textColor = '#ffffff',
  align = 'center',
  backgroundImage = null
}) {
  const size = 1000;
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext('2d');

  // background (gradient / image)
  const bg = await loadBackground(backgroundImage, size);
  if (bg) {
    ctx.drawImage(bg, 0, 0, size, size);
  } else {
    const g = ctx.createLinearGradient(0, 0, 0, size);
    g.addColorStop(0, '#061226');
    g.addColorStop(1, '#071827');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  }

  ctx.textAlign = align;
  ctx.fillStyle = textColor;
  ctx.strokeStyle = 'rgba(0,0,0,0.5)';
  ctx.lineWidth = 6;

  const padding = 60;
  const maxWidth = size - padding * 2;
  const x = align === 'center' ? size / 2 : (align === 'left' ? padding : size - padding);

  // top text
  let topFont = adjustFontSize(ctx, textTop, maxWidth, fontSize, fontFamily);
  ctx.font = `bold ${topFont}px ${fontFamily}`;
  let y = padding + topFont;
  for (let line of wrapText(ctx, textTop, maxWidth)) {
    ctx.strokeText(line, x, y);
    ctx.fillText(line, x, y);
    y += topFont * 1.2;
  }

  // bottom text
  let bottomFont = adjustFontSize(ctx, textBottom, maxWidth, Math.floor(fontSize * 0.9), fontFamily);
  ctx.font = `bold ${bottomFont}px ${fontFamily}`;
  let bottomLines = wrapText(ctx, textBottom, maxWidth);
  let yb = size - padding - (bottomLines.length - 1) * Math.floor(bottomFont * 1.2);
  for (let line of bottomLines) {
    ctx.strokeText(line, x, yb);
    ctx.fillText(line, x, yb);
    yb += Math.floor(bottomFont * 1.2);
  }

  // watermark
  ctx.font = `12px ${fontFamily}`;
  ctx.textAlign = 'right';
  ctx.fillStyle = 'rgba(255,255,255,0.06)';
  ctx.fillText('generated with canvas', size - 12, size - 10);

  // return langsung buffer
  return canvas.toBuffer('image/png');
}

function run(command) {
  return new Promise((resolve, reject) => {
    exec(command, (err, stdout, stderr) => {
      if (err) return reject(stderr || err);
      resolve(stdout.trim());
    });
  });
}

module.exports = { 
  Ytdl,
  yt_search,
  angka,
  ytM4,
  ytM3,
  CatBox,
  CloudMini,
  toBase64,
  tiktokDownloaderVideo,
  addAfkUser,
  checkAfkUser,
  getAfkReason,
  getAfkTime,
  getAfkId,
  getAfkPosition,
  randomNomor,
  verifyPassword,
  verifyPhoneNumber,
  isFiltered,
  addFilter,
  addSpam,
  ResetSpam,
  isSpam,
  createQRIS,
  checkStatus,
  askAI,
  addSewaGroup,
  getSewaPosition,
  getSewaExpired,
  expiredCheck,
  models,
  smeme,
  run
}

let file = require.resolve(__filename)
fs.watchFile(file, () => {
	fs.unwatchFile(file)
	console.log('\x1b[0;32m' + __filename + ' \x1b[1;32mupdated!\x1b[0m')
	delete require.cache[file]
	require(file)
});