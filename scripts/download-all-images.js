const fs = require('fs');
const path = require('path');
const https = require('https');

// Jina API key
const JINA_API_KEY = 'jina_3d4f6fc18773417b85622e6c5a62b40fIUT3oHdGfQUu8TZsY476hDMd4Lg-';
const COMPANIONS_DIR = path.join(__dirname, '..', 'images', 'companions');

// Load companion data
const allModelsData = require('../training-data/all-models-list.json');

// Build map of companion names to IDs
const companionMap = {};
allModelsData.models.forEach(model => {
  if (!model.gender.startsWith('anime')) {
    companionMap[model.name.toLowerCase()] = {
      id: model.id,
      name: model.name
    };
  }
});

// Our companions list
const ourCompanions = [
  'megan', 'grace', 'julia', 'bianca', 'raven', 'skye', 'sarah', 'paige',
  'claire', 'monica', 'poppy', 'clara', 'kylie', 'liv', 'amara', 'chloe',
  'daisy', 'julian', 'luca', 'malik', 'zayn', 'sebastian', 'rohan', 'aaron',
  'marwick', 'parker', 'jayden', 'noah', 'roman', 'quinn'
];

async function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function fetchWithJina(url) {
  const jinaUrl = `https://r.jina.ai/${url}`;

  console.log(`  Fetching: ${url}`);

  const response = await fetch(jinaUrl, {
    headers: {
      'Authorization': `Bearer ${JINA_API_KEY}`,
      'X-Return-Format': 'html',
      'X-Wait-For-Selector': 'img[src*="cdn.secrets.ai"]',
    }
  });

  if (!response.ok) {
    throw new Error(`Jina fetch failed: ${response.status} ${response.statusText}`);
  }

  return response.text();
}

async function downloadImage(url, filepath) {
  return new Promise((resolve, reject) => {
    const urlObj = new URL(url);

    const options = {
      hostname: urlObj.hostname,
      path: urlObj.pathname + urlObj.search,
      method: 'GET',
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
        'Accept': 'image/webp,image/apng,image/*,*/*;q=0.8',
        'Referer': 'https://www.secrets.ai/',
      }
    };

    https.get(options, (response) => {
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
          reject(new Error('Image too small, likely error page'));
        }
      });
      response.on('error', reject);
    }).on('error', reject);
  });
}

function extractImageUrls(html, modelId) {
  const urls = new Set();

  // Pattern 1: Find all cdn.secrets.ai URLs with JWT tokens
  const jwtPattern = /https:\/\/cdn\.secrets\.ai\/[A-Za-z0-9_=-]+\.[A-Za-z0-9_=-]+\.[A-Za-z0-9_=-]+/g;
  const jwtMatches = html.match(jwtPattern) || [];
  jwtMatches.forEach(url => urls.add(url));

  // Pattern 2: Look for img src attributes
  const srcPattern = /src=["']([^"']*cdn\.secrets\.ai[^"']*)["']/gi;
  let match;
  while ((match = srcPattern.exec(html)) !== null) {
    urls.add(match[1]);
  }

  // Pattern 3: Look for background images
  const bgPattern = /url\(["']?([^"'()]*cdn\.secrets\.ai[^"'()]*)["']?\)/gi;
  while ((match = bgPattern.exec(html)) !== null) {
    urls.add(match[1]);
  }

  // Filter to only this model's images by checking the JWT payload
  const modelUrls = [];
  for (const url of urls) {
    try {
      const parts = url.split('/');
      const token = parts[parts.length - 1];
      const payloadPart = token.split('.')[1];
      if (payloadPart) {
        const decoded = JSON.parse(Buffer.from(payloadPart, 'base64').toString());
        if (decoded.path && decoded.path.includes(modelId)) {
          modelUrls.push({ url, path: decoded.path });
        }
      }
    } catch (e) {
      // Not a valid JWT, skip
    }
  }

  return modelUrls;
}

async function scrapeAndDownload(companionName, modelId) {
  console.log(`\n${'='.repeat(60)}`);
  console.log(`Processing: ${companionName.toUpperCase()} (${modelId})`);
  console.log('='.repeat(60));

  const companionDir = path.join(COMPANIONS_DIR, companionName);
  if (!fs.existsSync(companionDir)) {
    fs.mkdirSync(companionDir, { recursive: true });
  }

  let downloadedCount = 0;

  try {
    // Try the model page which shows the gallery
    const modelUrl = `https://www.secrets.ai/model/${modelId}`;
    const html = await fetchWithJina(modelUrl);

    const imageUrls = extractImageUrls(html, modelId);
    console.log(`  Found ${imageUrls.length} image URLs for this model`);

    if (imageUrls.length === 0) {
      // Fallback: try the browse page
      console.log('  Trying browse page...');
      const browseUrl = `https://www.secrets.ai/browse/${modelId}`;
      const browseHtml = await fetchWithJina(browseUrl);
      const browseUrls = extractImageUrls(browseHtml, modelId);
      imageUrls.push(...browseUrls);
      console.log(`  Found ${browseUrls.length} additional URLs from browse page`);
    }

    // Download each image
    for (const { url, path: imagePath } of imageUrls) {
      try {
        // Determine filename from path
        let filename;
        if (imagePath.includes('profile.webp') || imagePath.includes('avatar.webp')) {
          filename = 'profile.webp';
        } else {
          const match = imagePath.match(/image(\d+)\.webp/);
          if (match) {
            filename = `image${match[1]}.webp`;
          } else {
            continue; // Skip unknown formats
          }
        }

        const filepath = path.join(companionDir, filename);

        // Skip if already exists and is valid
        if (fs.existsSync(filepath) && fs.statSync(filepath).size > 5000) {
          console.log(`    Skipping ${filename} (exists)`);
          continue;
        }

        await downloadImage(url, filepath);
        downloadedCount++;
        await sleep(300);

      } catch (err) {
        console.log(`    Error downloading: ${err.message}`);
      }
    }

  } catch (err) {
    console.log(`  Error scraping: ${err.message}`);
  }

  // List what we have
  const files = fs.readdirSync(companionDir).filter(f => f.endsWith('.webp'));
  console.log(`  Total images for ${companionName}: ${files.length} (${files.join(', ')})`);

  return downloadedCount;
}

async function main() {
  console.log('\n' + '='.repeat(70));
  console.log('  COMPANION IMAGE DOWNLOADER - ALL IMAGES');
  console.log('  Using Jina AI to get fresh CDN URLs');
  console.log('='.repeat(70));

  let totalDownloaded = 0;
  let companionsProcessed = 0;

  for (const name of ourCompanions) {
    const companion = companionMap[name];

    if (!companion) {
      console.log(`\nWarning: No model ID found for ${name}`);
      continue;
    }

    const downloaded = await scrapeAndDownload(name, companion.id);
    totalDownloaded += downloaded;
    companionsProcessed++;

    // Rate limiting
    await sleep(2000);
  }

  console.log('\n' + '='.repeat(70));
  console.log('  DOWNLOAD COMPLETE');
  console.log('='.repeat(70));
  console.log(`  Companions processed: ${companionsProcessed}`);
  console.log(`  New images downloaded: ${totalDownloaded}`);

  // Summary of all companions
  console.log('\n  Image counts per companion:');
  for (const name of ourCompanions) {
    const dir = path.join(COMPANIONS_DIR, name);
    if (fs.existsSync(dir)) {
      const files = fs.readdirSync(dir).filter(f => f.endsWith('.webp'));
      console.log(`    ${name}: ${files.length} images`);
    }
  }

  console.log('='.repeat(70) + '\n');
}

main().catch(console.error);
