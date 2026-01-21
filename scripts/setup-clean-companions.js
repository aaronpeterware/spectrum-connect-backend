const fs = require('fs');
const path = require('path');
const https = require('https');

const COMPANIONS_DIR = path.join(__dirname, '..', 'images', 'companions');

// 10 clean companions - 5 women, 5 men
const companions = [
  // Women
  { name: 'emma', displayName: 'Emma', gender: 'female', age: 28, location: 'New York, USA',
    bio: 'Coffee enthusiast and book lover. I work in marketing and enjoy hiking on weekends.',
    images: [
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&h=400&fit=crop&crop=face',
    ]
  },
  { name: 'sophie', displayName: 'Sophie', gender: 'female', age: 26, location: 'Los Angeles, USA',
    bio: 'Yoga instructor and plant mom. Looking for genuine connections and good conversations.',
    images: [
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=400&fit=crop&crop=face',
    ]
  },
  { name: 'olivia', displayName: 'Olivia', gender: 'female', age: 30, location: 'Chicago, USA',
    bio: 'Software engineer by day, amateur chef by night. I love trying new restaurants.',
    images: [
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&h=400&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=400&h=400&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1496440737103-cd596325d314?w=400&h=400&fit=crop&crop=face',
    ]
  },
  { name: 'ava', displayName: 'Ava', gender: 'female', age: 25, location: 'Seattle, USA',
    bio: 'Graduate student studying psychology. I enjoy long walks and meaningful conversations.',
    images: [
      'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&h=400&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=400&h=400&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=400&h=400&fit=crop&crop=face',
    ]
  },
  { name: 'mia', displayName: 'Mia', gender: 'female', age: 27, location: 'Austin, USA',
    bio: 'Music teacher who loves live concerts and road trips. Always up for an adventure.',
    images: [
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1506863530036-1efeddceb993?w=400&h=400&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1464863979621-258859e62245?w=400&h=400&fit=crop&crop=face',
    ]
  },
  // Men
  { name: 'james', displayName: 'James', gender: 'male', age: 29, location: 'Boston, USA',
    bio: 'Architect with a passion for design and sustainability. Weekend cyclist.',
    images: [
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
    ]
  },
  { name: 'lucas', displayName: 'Lucas', gender: 'male', age: 31, location: 'Denver, USA',
    bio: 'Physical therapist who enjoys skiing and camping. Dog dad to a golden retriever.',
    images: [
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1504257432389-52343af06ae3?w=400&h=400&fit=crop&crop=face',
    ]
  },
  { name: 'ethan', displayName: 'Ethan', gender: 'male', age: 27, location: 'San Francisco, USA',
    bio: 'Product manager at a tech startup. Love cooking, basketball, and board games.',
    images: [
      'https://images.unsplash.com/photo-1463453091185-61582044d556?w=400&h=400&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400&h=400&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=400&h=400&fit=crop&crop=face',
    ]
  },
  { name: 'noah', displayName: 'Noah', gender: 'male', age: 28, location: 'Portland, USA',
    bio: 'Freelance photographer and coffee snob. Always looking for the next great shot.',
    images: [
      'https://images.unsplash.com/photo-1534030347209-467a5b0ad3e6?w=400&h=400&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&h=400&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=400&h=400&fit=crop&crop=face',
    ]
  },
  { name: 'liam', displayName: 'Liam', gender: 'male', age: 30, location: 'Miami, USA',
    bio: 'Marine biologist who loves the ocean and sustainability. Beach volleyball on weekends.',
    images: [
      'https://images.unsplash.com/photo-1552058544-f2b08422138a?w=400&h=400&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1548372290-8d01b6c8e78c?w=400&h=400&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop&crop=face',
    ]
  },
];

async function downloadImage(url, filepath) {
  return new Promise((resolve, reject) => {
    const urlObj = new URL(url);

    const options = {
      hostname: urlObj.hostname,
      path: urlObj.pathname + urlObj.search,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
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
        fs.writeFileSync(filepath, buffer);
        console.log(`  Saved: ${path.basename(filepath)} (${Math.round(buffer.length/1024)}KB)`);
        resolve();
      });
      response.on('error', reject);
    }).on('error', reject);
  });
}

async function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function main() {
  console.log('Setting up 10 clean companions...\n');

  // Create companion data for the app
  const companionData = [];

  for (const companion of companions) {
    console.log(`\nProcessing ${companion.displayName}...`);

    const dir = path.join(COMPANIONS_DIR, companion.name);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    // Download images
    for (let i = 0; i < companion.images.length; i++) {
      const filename = i === 0 ? 'profile.webp' : `image${i}.webp`;
      const filepath = path.join(dir, filename);

      try {
        await downloadImage(companion.images[i], filepath);
        await sleep(500);
      } catch (err) {
        console.log(`  Error downloading ${filename}: ${err.message}`);
      }
    }

    // Add to companion data
    companionData.push({
      id: companion.name,
      name: companion.displayName,
      age: companion.age,
      location: companion.location,
      bio: companion.bio,
      gender: companion.gender,
      images: companion.images.length,
    });
  }

  // Save companion data
  const dataPath = path.join(__dirname, '..', 'app', 'data', 'companions.json');
  const dataDir = path.dirname(dataPath);
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
  fs.writeFileSync(dataPath, JSON.stringify({ companions: companionData }, null, 2));
  console.log(`\nSaved companion data to ${dataPath}`);

  console.log('\n✓ Setup complete! 10 clean companions created.');
}

main().catch(console.error);
