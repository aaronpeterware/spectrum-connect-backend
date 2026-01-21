const fs = require('fs');
const path = require('path');
const https = require('https');

// Jina API key
const JINA_API_KEY = 'jina_3d4f6fc18773417b85622e6c5a62b40fIUT3oHdGfQUu8TZsY476hDMd4Lg-';
const COMPANIONS_DIR = path.join(__dirname, '..', 'images', 'companions');

// Load companion data from the scraped JSON
const allModelsData = require('../training-data/all-models-list.json');

// Map of our app's companion names to their secrets.ai IDs
const companionNameToId = {};
allModelsData.models.forEach(model => {
  // Only include non-anime characters that we use
  if (!model.gender.startsWith('anime')) {
    companionNameToId[model.name.toLowerCase()] = model.id;
  }
});

// Our companions list (lowercase names)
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

  console.log(`    Fetching via Jina: ${url}`);

  const response = await fetch(jinaUrl, {
    headers: {
      'Authorization': `Bearer ${JINA_API_KEY}`,
      'X-Return-Format': 'html',
    }
  });

  if (!response.ok) {
    throw new Error(`Jina fetch failed: ${response.status} ${response.statusText}`);
  }

  return response.text();
}

async function downloadImage(url, filepath) {
  return new Promise((resolve, reject) => {
    console.log(`    Downloading: ${path.basename(filepath)}`);

    https.get(url, (response) => {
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
        fs.writeFileSync(filepath, buffer);
        console.log(`    Saved: ${path.basename(filepath)} (${Math.round(buffer.length/1024)}KB)`);
        resolve();
      });
      response.on('error', reject);
    }).on('error', reject);
  });
}

async function scrapeCompanionImages(companionName, modelId) {
  console.log(`\n${'='.repeat(50)}`);
  console.log(`Scraping: ${companionName} (${modelId})`);
  console.log('='.repeat(50));

  const companionDir = path.join(COMPANIONS_DIR, companionName);
  if (!fs.existsSync(companionDir)) {
    fs.mkdirSync(companionDir, { recursive: true });
  }

  try {
    // Try the model profile page URL
    const profileUrl = `https://www.secrets.ai/browse/${modelId}`;
    const html = await fetchWithJina(profileUrl);

    // Extract all CDN image URLs - look for the JWT-signed URLs
    const cdnPattern = /https:\/\/cdn\.secrets\.ai\/[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+/g;
    const allUrls = html.match(cdnPattern) || [];

    // Also look for direct image references
    const imgSrcPattern = /src=["']([^"']*cdn\.secrets\.ai[^"']*)["']/gi;
    let match;
    while ((match = imgSrcPattern.exec(html)) !== null) {
      if (!allUrls.includes(match[1])) {
        allUrls.push(match[1]);
      }
    }

    // Dedupe
    const uniqueUrls = [...new Set(allUrls)];
    console.log(`  Found ${uniqueUrls.length} potential image URLs`);

    if (uniqueUrls.length === 0) {
      console.log('  No images found on page, checking alternate URLs...');

      // Try alternate URL patterns
      const altUrls = [
        `https://www.secrets.ai/model/${modelId}`,
        `https://www.secrets.ai/chat/${modelId}`,
      ];

      for (const altUrl of altUrls) {
        try {
          const altHtml = await fetchWithJina(altUrl);
          const altMatches = altHtml.match(cdnPattern) || [];
          uniqueUrls.push(...altMatches);
          await sleep(1000);
        } catch (e) {
          // Ignore errors for alternate URLs
        }
      }
    }

    // Download images
    let profileSaved = false;
    let imageIndex = 1;
    let downloadedCount = 0;

    for (const imageUrl of uniqueUrls) {
      try {
        // Decode the JWT to see what type of image it is
        const parts = imageUrl.split('/').pop().split('.');
        if (parts.length < 3) continue;

        const payload = parts[1];
        let imagePath = '';

        try {
          const decoded = JSON.parse(Buffer.from(payload, 'base64').toString());
          imagePath = decoded.path || '';
        } catch {
          continue;
        }

        // Check if this image belongs to our model
        if (!imagePath.includes(modelId)) continue;

        let filename;
        if (imagePath.includes('avatar') || imagePath.includes('profile')) {
          if (profileSaved) continue;
          filename = 'profile.webp';
          profileSaved = true;
        } else if (imagePath.match(/image(\d+)/)) {
          const imgNum = imagePath.match(/image(\d+)/)[1];
          filename = `image${imgNum}.webp`;
        } else {
          filename = `image${imageIndex}.webp`;
          imageIndex++;
        }

        const filepath = path.join(companionDir, filename);

        // Skip if already exists and has content
        if (fs.existsSync(filepath) && fs.statSync(filepath).size > 1000) {
          console.log(`    Skipping ${filename} (already exists)`);
          continue;
        }

        await downloadImage(imageUrl, filepath);
        downloadedCount++;
        await sleep(500); // Rate limiting

      } catch (err) {
        console.log(`    Error with image: ${err.message}`);
      }
    }

    console.log(`  Downloaded ${downloadedCount} new images for ${companionName}`);
    return downloadedCount;

  } catch (err) {
    console.log(`  Error scraping ${companionName}: ${err.message}`);
    return 0;
  }
}

async function main() {
  console.log('\n' + '='.repeat(60));
  console.log('  COMPANION IMAGE SCRAPER');
  console.log('  Using Jina AI to fetch from secrets.ai');
  console.log('='.repeat(60));
  console.log(`\nFound ${Object.keys(companionNameToId).length} models in source data`);
  console.log(`Our app uses ${ourCompanions.length} companions\n`);

  let totalDownloaded = 0;
  let companionsProcessed = 0;

  for (const name of ourCompanions) {
    const modelId = companionNameToId[name];

    if (!modelId) {
      console.log(`\nWarning: No model ID found for ${name}`);
      continue;
    }

    const downloaded = await scrapeCompanionImages(name, modelId);
    totalDownloaded += downloaded;
    companionsProcessed++;

    // Rate limiting between companions
    await sleep(2000);
  }

  console.log('\n' + '='.repeat(60));
  console.log('  SCRAPING COMPLETE');
  console.log('='.repeat(60));
  console.log(`  Companions processed: ${companionsProcessed}`);
  console.log(`  Total images downloaded: ${totalDownloaded}`);
  console.log('='.repeat(60) + '\n');
}

main().catch(console.error);
