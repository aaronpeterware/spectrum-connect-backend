const { createCanvas } = require('canvas');
const fs = require('fs');
const path = require('path');

// Brand color
const BRAND_COLOR = '#6C63FF';
const BRAND_COLOR_DARK = '#5A52D9';
const WHITE = '#FFFFFF';

// Icon configurations
const mainIcons = [
  { name: 'icon-72x72.png', size: 72 },
  { name: 'icon-96x96.png', size: 96 },
  { name: 'icon-128x128.png', size: 128 },
  { name: 'icon-144x144.png', size: 144 },
  { name: 'icon-152x152.png', size: 152 },
  { name: 'icon-192x192.png', size: 192 },
  { name: 'icon-384x384.png', size: 384 },
  { name: 'icon-512x512.png', size: 512 },
];

const shortcutIcons = [
  { name: 'companion-96x96.png', size: 96, symbol: 'heart' },
  { name: 'community-96x96.png', size: 96, symbol: 'people' },
  { name: 'messages-96x96.png', size: 96, symbol: 'chat' },
];

const badgeIcon = { name: 'badge-72x72.png', size: 72 };

const screenshots = [
  { name: 'dashboard.png', width: 1280, height: 720 },
  { name: 'mobile-home.png', width: 390, height: 844 },
];

// Helper to draw rounded rectangle
function roundRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

// Generate main app icon with "SC" text
function generateMainIcon(size) {
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext('2d');

  // Background with rounded corners
  const radius = size * 0.2;
  roundRect(ctx, 0, 0, size, size, radius);

  // Gradient background
  const gradient = ctx.createLinearGradient(0, 0, size, size);
  gradient.addColorStop(0, BRAND_COLOR);
  gradient.addColorStop(1, BRAND_COLOR_DARK);
  ctx.fillStyle = gradient;
  ctx.fill();

  // Add subtle inner glow
  ctx.shadowColor = 'rgba(255, 255, 255, 0.3)';
  ctx.shadowBlur = size * 0.1;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = -size * 0.02;

  // Draw "SC" text
  ctx.fillStyle = WHITE;
  ctx.shadowColor = 'transparent';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const fontSize = size * 0.5;
  ctx.font = `bold ${fontSize}px Arial, sans-serif`;
  ctx.fillText('SC', size / 2, size / 2 - size * 0.05);

  // Add decorative spectrum lines at bottom
  const lineY = size * 0.78;
  const lineHeight = size * 0.04;
  const colors = ['#FF6B6B', '#FFE66D', '#4ECDC4', '#45B7D1', '#96E6A1'];
  const lineWidth = size * 0.12;
  const gap = size * 0.02;
  const totalWidth = colors.length * lineWidth + (colors.length - 1) * gap;
  const startX = (size - totalWidth) / 2;

  colors.forEach((color, i) => {
    ctx.fillStyle = color;
    const x = startX + i * (lineWidth + gap);
    roundRect(ctx, x, lineY, lineWidth, lineHeight, lineHeight / 2);
    ctx.fill();
  });

  return canvas.toBuffer('image/png');
}

// Generate shortcut icon with symbol
function generateShortcutIcon(size, symbol) {
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext('2d');

  // Background
  const radius = size * 0.2;
  roundRect(ctx, 0, 0, size, size, radius);

  const gradient = ctx.createLinearGradient(0, 0, size, size);
  gradient.addColorStop(0, BRAND_COLOR);
  gradient.addColorStop(1, BRAND_COLOR_DARK);
  ctx.fillStyle = gradient;
  ctx.fill();

  ctx.fillStyle = WHITE;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const centerX = size / 2;
  const centerY = size / 2;

  // Draw symbol based on type
  switch (symbol) {
    case 'heart':
      // Draw a heart shape
      ctx.beginPath();
      const heartSize = size * 0.35;
      const topY = centerY - heartSize * 0.3;
      ctx.moveTo(centerX, topY + heartSize);
      ctx.bezierCurveTo(centerX - heartSize * 1.5, topY + heartSize * 0.3, centerX - heartSize * 0.8, topY - heartSize * 0.5, centerX, topY + heartSize * 0.2);
      ctx.bezierCurveTo(centerX + heartSize * 0.8, topY - heartSize * 0.5, centerX + heartSize * 1.5, topY + heartSize * 0.3, centerX, topY + heartSize);
      ctx.fill();
      break;
    case 'people':
      // Draw two people silhouettes
      const personSize = size * 0.15;
      // Left person
      ctx.beginPath();
      ctx.arc(centerX - personSize * 0.8, centerY - personSize * 0.5, personSize * 0.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(centerX - personSize * 0.8, centerY + personSize * 0.8, personSize * 0.7, Math.PI, 0);
      ctx.fill();
      // Right person
      ctx.beginPath();
      ctx.arc(centerX + personSize * 0.8, centerY - personSize * 0.5, personSize * 0.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(centerX + personSize * 0.8, centerY + personSize * 0.8, personSize * 0.7, Math.PI, 0);
      ctx.fill();
      break;
    case 'chat':
      // Draw a chat bubble
      const bubbleSize = size * 0.35;
      roundRect(ctx, centerX - bubbleSize, centerY - bubbleSize * 0.7, bubbleSize * 2, bubbleSize * 1.2, bubbleSize * 0.25);
      ctx.fill();
      // Chat bubble tail
      ctx.beginPath();
      ctx.moveTo(centerX - bubbleSize * 0.3, centerY + bubbleSize * 0.5);
      ctx.lineTo(centerX - bubbleSize * 0.6, centerY + bubbleSize * 0.9);
      ctx.lineTo(centerX + bubbleSize * 0.1, centerY + bubbleSize * 0.5);
      ctx.fill();
      // Dots inside bubble
      ctx.fillStyle = BRAND_COLOR;
      const dotSize = size * 0.06;
      ctx.beginPath();
      ctx.arc(centerX - bubbleSize * 0.4, centerY - bubbleSize * 0.1, dotSize, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(centerX, centerY - bubbleSize * 0.1, dotSize, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(centerX + bubbleSize * 0.4, centerY - bubbleSize * 0.1, dotSize, 0, Math.PI * 2);
      ctx.fill();
      break;
    default:
      ctx.font = `bold ${size * 0.5}px Arial, sans-serif`;
      ctx.fillText('SC', centerX, centerY);
  }

  return canvas.toBuffer('image/png');
}

// Generate badge icon (simpler, for notifications)
function generateBadgeIcon(size) {
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext('2d');

  // Circular background
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
  ctx.fillStyle = BRAND_COLOR;
  ctx.fill();

  // "SC" text
  ctx.fillStyle = WHITE;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const fontSize = size * 0.4;
  ctx.font = `bold ${fontSize}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
  ctx.fillText('SC', size / 2, size / 2 + size * 0.02);

  return canvas.toBuffer('image/png');
}

// Generate screenshot placeholder
function generateScreenshot(width, height, type) {
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext('2d');

  // Background gradient
  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, '#F8F9FA');
  gradient.addColorStop(1, '#E9ECEF');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  // Header bar
  ctx.fillStyle = BRAND_COLOR;
  const headerHeight = height * 0.08;
  ctx.fillRect(0, 0, width, headerHeight);

  // Header text
  ctx.fillStyle = WHITE;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  const headerFontSize = headerHeight * 0.5;
  ctx.font = `bold ${headerFontSize}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
  ctx.fillText('Spectrum Connect', width * 0.05, headerHeight / 2);

  // Content area placeholder
  const contentY = headerHeight + height * 0.05;
  const contentPadding = width * 0.05;

  // Card placeholder
  ctx.fillStyle = WHITE;
  ctx.shadowColor = 'rgba(0, 0, 0, 0.1)';
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 2;

  const cardWidth = width - contentPadding * 2;
  const cardHeight = height * 0.25;
  roundRect(ctx, contentPadding, contentY, cardWidth, cardHeight, 10);
  ctx.fill();

  // Reset shadow
  ctx.shadowColor = 'transparent';

  // Card content placeholder lines
  ctx.fillStyle = '#DEE2E6';
  const lineHeight = cardHeight * 0.08;
  const lineY1 = contentY + cardHeight * 0.2;
  roundRect(ctx, contentPadding * 2, lineY1, cardWidth * 0.6, lineHeight, lineHeight / 2);
  ctx.fill();

  roundRect(ctx, contentPadding * 2, lineY1 + lineHeight * 2, cardWidth * 0.8, lineHeight, lineHeight / 2);
  ctx.fill();

  roundRect(ctx, contentPadding * 2, lineY1 + lineHeight * 4, cardWidth * 0.4, lineHeight, lineHeight / 2);
  ctx.fill();

  // Second card
  const card2Y = contentY + cardHeight + height * 0.03;
  ctx.fillStyle = WHITE;
  ctx.shadowColor = 'rgba(0, 0, 0, 0.1)';
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 2;
  roundRect(ctx, contentPadding, card2Y, cardWidth, cardHeight * 0.8, 10);
  ctx.fill();

  ctx.shadowColor = 'transparent';

  // Spectrum colors bar at bottom of screenshot
  const barY = height - height * 0.05;
  const barHeight = height * 0.03;
  const colors = ['#FF6B6B', '#FFE66D', '#4ECDC4', '#45B7D1', '#96E6A1'];
  const segmentWidth = width / colors.length;

  colors.forEach((color, i) => {
    ctx.fillStyle = color;
    ctx.fillRect(i * segmentWidth, barY, segmentWidth, barHeight);
  });

  // Add type label
  ctx.fillStyle = '#6C757D';
  ctx.textAlign = 'center';
  ctx.font = `${height * 0.03}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
  ctx.fillText(type === 'dashboard' ? 'Dashboard View' : 'Mobile Home', width / 2, height / 2);

  return canvas.toBuffer('image/png');
}

// Main execution
async function main() {
  const iconsDir = path.join(__dirname, '..', 'icons');
  const screenshotsDir = path.join(__dirname, '..', 'screenshots');

  // Ensure directories exist
  if (!fs.existsSync(iconsDir)) {
    fs.mkdirSync(iconsDir, { recursive: true });
  }
  if (!fs.existsSync(screenshotsDir)) {
    fs.mkdirSync(screenshotsDir, { recursive: true });
  }

  console.log('Generating PWA icons...\n');

  // Generate main icons
  console.log('Main app icons:');
  for (const icon of mainIcons) {
    const buffer = generateMainIcon(icon.size);
    const filePath = path.join(iconsDir, icon.name);
    fs.writeFileSync(filePath, buffer);
    console.log(`  Created: ${icon.name}`);
  }

  // Generate shortcut icons
  console.log('\nShortcut icons:');
  for (const icon of shortcutIcons) {
    const buffer = generateShortcutIcon(icon.size, icon.symbol);
    const filePath = path.join(iconsDir, icon.name);
    fs.writeFileSync(filePath, buffer);
    console.log(`  Created: ${icon.name}`);
  }

  // Generate badge icon
  console.log('\nBadge icon:');
  const badgeBuffer = generateBadgeIcon(badgeIcon.size);
  fs.writeFileSync(path.join(iconsDir, badgeIcon.name), badgeBuffer);
  console.log(`  Created: ${badgeIcon.name}`);

  // Generate screenshots
  console.log('\nScreenshots:');
  for (const screenshot of screenshots) {
    const type = screenshot.name.includes('dashboard') ? 'dashboard' : 'mobile';
    const buffer = generateScreenshot(screenshot.width, screenshot.height, type);
    const filePath = path.join(screenshotsDir, screenshot.name);
    fs.writeFileSync(filePath, buffer);
    console.log(`  Created: ${screenshot.name} (${screenshot.width}x${screenshot.height})`);
  }

  console.log('\nAll icons and screenshots generated successfully!');
}

main().catch(console.error);
