const https = require('https');
const fs = require('fs');

function download(url, dest) {
  return new Promise((resolve, reject) => {
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' } }, (res) => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        return download(res.headers.location, dest).then(resolve).catch(reject);
      }
      if (res.statusCode !== 200) {
        return reject(new Error(`Status: ${res.statusCode}`));
      }
      const file = fs.createWriteStream(dest);
      res.pipe(file);
      file.on('finish', () => file.close(resolve));
    }).on('error', err => {
      fs.unlink(dest, () => reject(err));
    });
  });
}

(async () => {
  try {
    await download("https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Airtel_logo.svg/512px-Airtel_logo.svg.png", "public/logos/airtel-dth.png");
    await download("https://upload.wikimedia.org/wikipedia/commons/thumb/c/c9/Sun_Direct_Logo.png/320px-Sun_Direct_Logo.png", "public/logos/sun-direct.png");
    await download("https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Videocon_d2h_logo.png/320px-Videocon_d2h_logo.png", "public/logos/videocon-d2h.png");
    console.log("Success");
  } catch (e) { console.error(e); }
})();
