const fs = require('fs');
const path = require('path');
const https = require('https');

const JINA_API_KEY = 'jina_3d4f6fc18773417b85622e6c5a62b40fIUT3oHdGfQUu8TZsY476hDMd4Lg-';
const COMPANIONS_DIR = path.join(__dirname, '..', 'images', 'companions');

const allModelsData = require('../training-data/all-models-list.json');

const companionMap = {};
allModelsData.models.forEach(model => {
  if (!model.gender.startsWith('anime')) {
    companionMap[model.name.toLowerCase()] = { id: model.id, name: model.name };
  }
});

// Companions that still need images (have only 1 image)
const needsImages = [
  'megan', 'grace', 'bianca', 'raven', 'skye', 'sarah', 'paige',
  'claire', 'poppy', 'clara', 'liv', 'amara', 'chloe',
  'julian', 'luca', 'malik', 'zayn', 'sebastian', 'rohan', 'aaron',
  'marwick', 'parker', 'jayden', 'noah', 'roman', 'quinn'
];

async function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function fetchWithJina(url, waitFor = null) {
  const jinaUrl = `https://r.jina.ai/${url}`;
  console.log(`  Fetching: ${url}`);

  const headers = {
    'Authorization': `Bearer ${JINA_API_KEY}`,
    'X-Return-Format': 'html',
  };

  if (waitFor) {
    headers['X-Wait-For-Selector'] = waitFor;
  }

  const response = await fetch(jinaUrl, { headers });
  if (!response.ok) {
    throw new Error(`Jina fetch failed: ${response.status}`);
  }
  return response.text();
}

async function downloadImage(url, filepath) {
  return new Promise((resolve, reject) => {
    const urlObj = new URL(url);
    https.get({
      hostname: urlObj.hostname,
      path: urlObj.pathname + urlObj.search,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
        'Referer': 'https://www.secrets.ai/',
      }
    }, (response) => {
      if (response.statusCode === 301 || response.statusCode === 302) {
        downloadImage(response.headers.location, filepath).then(resolve).catch(reject);
        return;
      }
      if (response.statusCode !== 200) {
        reject(new Error(`HTTP ${response.statusCode}`));
        return;
      }
      const chunks = [];
      response.on('data', chunk => chunks.push(chunk));
      response.on('end', () => {
        const buffer = Buffer.concat(chunks);
        if (buffer.length > 1000) {
          fs.writeFileSync(filepath, buffer);
          console.log(`    Saved: ${path.basename(filepath)} (${Math.round(buffer.length/1024)}KB)`);
          resolve(true);
        } else {
          reject(new Error('Image too small'));
        }
      });
      response.on('error', reject);
    }).on('error', reject);
  });
}

function extractAllCdnUrls(html, modelId) {
  const urls = new Map();

  // Find ALL cdn.secrets.ai URLs
  const patterns = [
    /https:\/\/cdn\.secrets\.ai\/[A-Za-z0-9_=.-]+\.[A-Za-z0-9_=.-]+\.[A-Za-z0-9_=.-]+/g,
    /src=["']([^"']*cdn\.secrets\.ai[^"']*)["']/gi,
  ];

  for (const pattern of patterns) {
    const matches = html.matchAll(pattern);
    for (const match of matches) {
      const url = match[1] || match[0];
      try {
        const parts = url.split('/');
        const token = parts[parts.length - 1];
        const [header, payload, sig] = token.split('.');
        if (payload) {
          const decoded = JSON.parse(Buffer.from(payload, 'base64').toString());
          if (decoded.path && decoded.path.includes(modelId)) {
            // Determine type
            if (decoded.path.includes('profile') || decoded.path.includes('avatar')) {
              urls.set('profile', url);
            } else {
              const match = decoded.path.match(/image(\d+)/);
              if (match) {
                urls.set(`image${match[1]}`, url);
              }
            }
          }
        }
      } catch (e) {}
    }
  }

  return urls;
}

async function scrapeCompanion(name, modelId) {
  console.log(`\n${'='.repeat(50)}`);
  console.log(`${name.toUpperCase()} (${modelId})`);
  console.log('='.repeat(50));

  const dir = path.join(COMPANIONS_DIR, name);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

  let allUrls = new Map();

  // Try multiple page types
  const pages = [
    `https://www.secrets.ai/chat/${modelId}`,
    `https://www.secrets.ai/model/${modelId}`,
    `https://www.secrets.ai/browse/${modelId}`,
  ];

  for (const pageUrl of pages) {
    try {
      const html = await fetchWithJina(pageUrl, 'img');
      const urls = extractAllCdnUrls(html, modelId);
      console.log(`  Found ${urls.size} URLs from ${pageUrl.split('/')[3]}`);

      for (const [key, url] of urls) {
        if (!allUrls.has(key)) {
          allUrls.set(key, url);
        }
      }

      await sleep(1500);

      // If we have 10 images, we're done
      if (allUrls.size >= 10) break;

    } catch (err) {
      console.log(`  Error on ${pageUrl}: ${err.message}`);
    }
  }

  console.log(`  Total unique URLs found: ${allUrls.size}`);

  // Download
  let downloaded = 0;
  for (const [key, url] of allUrls) {
    const filename = key === 'profile' ? 'profile.webp' : `${key}.webp`;
    const filepath = path.join(dir, filename);

    if (fs.existsSync(filepath) && fs.statSync(filepath).size > 5000) {
      continue;
    }

    try {
      await downloadImage(url, filepath);
      downloaded++;
      await sleep(300);
    } catch (err) {
      console.log(`    Error: ${err.message}`);
    }
  }

  const files = fs.readdirSync(dir).filter(f => f.endsWith('.webp'));
  console.log(`  Final: ${files.length} images`);
  return downloaded;
}

async function main() {
  console.log('\n' + '='.repeat(60));
  console.log('  SCRAPING CHAT/MODEL/BROWSE PAGES');
  console.log('='.repeat(60));

  let total = 0;
  for (const name of needsImages) {
    const companion = companionMap[name];
    if (!companion) {
      console.log(`\nSkipping ${name} - no model ID`);
      continue;
    }

    const downloaded = await scrapeCompanion(name, companion.id);
    total += downloaded;
    await sleep(2000);
  }

  console.log('\n' + '='.repeat(60));
  console.log(`  COMPLETE - Downloaded ${total} new images`);
  console.log('='.repeat(60));

  // Final summary
  console.log('\n  Results:');
  for (const name of needsImages) {
    const dir = path.join(COMPANIONS_DIR, name);
    if (fs.existsSync(dir)) {
      const files = fs.readdirSync(dir).filter(f => f.endsWith('.webp'));
      console.log(`    ${name}: ${files.length} images`);
    }
  }
}

main().catch(console.error);
