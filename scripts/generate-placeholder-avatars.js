const { createCanvas } = require('canvas');
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

// Image size
const SIZE = 400;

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

// Generate female placeholder avatar
function generateFemalePlaceholder() {
  const canvas = createCanvas(SIZE, SIZE);
  const ctx = canvas.getContext('2d');

  // Background gradient - softer pink/purple tones
  const gradient = ctx.createLinearGradient(0, 0, SIZE, SIZE);
  gradient.addColorStop(0, '#9D8FFF');  // Softer purple
  gradient.addColorStop(1, '#FF8FB1');  // Soft pink
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, SIZE, SIZE);

  // Add subtle radial overlay for depth
  const radialGradient = ctx.createRadialGradient(
    SIZE / 2, SIZE / 2, 0,
    SIZE / 2, SIZE / 2, SIZE * 0.7
  );
  radialGradient.addColorStop(0, 'rgba(255, 255, 255, 0.15)');
  radialGradient.addColorStop(1, 'rgba(0, 0, 0, 0.1)');
  ctx.fillStyle = radialGradient;
  ctx.fillRect(0, 0, SIZE, SIZE);

  // Silhouette color
  const silhouetteColor = 'rgba(255, 255, 255, 0.9)';

  // Draw head (circle) - slightly higher for female
  const headRadius = SIZE * 0.15;
  const headCenterX = SIZE / 2;
  const headCenterY = SIZE * 0.32;

  ctx.fillStyle = silhouetteColor;
  ctx.beginPath();
  ctx.arc(headCenterX, headCenterY, headRadius, 0, Math.PI * 2);
  ctx.fill();

  // Draw shoulders (curved, softer shape for female)
  const shoulderY = SIZE * 0.52;
  const shoulderWidth = SIZE * 0.45;
  const shoulderHeight = SIZE * 0.35;

  ctx.beginPath();
  ctx.moveTo(headCenterX - shoulderWidth / 2, SIZE);
  ctx.quadraticCurveTo(
    headCenterX - shoulderWidth / 2 - 10,
    shoulderY + shoulderHeight * 0.3,
    headCenterX - shoulderWidth * 0.35,
    shoulderY
  );
  ctx.quadraticCurveTo(
    headCenterX,
    shoulderY - SIZE * 0.08,
    headCenterX + shoulderWidth * 0.35,
    shoulderY
  );
  ctx.quadraticCurveTo(
    headCenterX + shoulderWidth / 2 + 10,
    shoulderY + shoulderHeight * 0.3,
    headCenterX + shoulderWidth / 2,
    SIZE
  );
  ctx.closePath();
  ctx.fill();

  // Draw heart icon
  const heartCenterX = SIZE / 2;
  const heartCenterY = SIZE * 0.72;
  const heartSize = SIZE * 0.12;

  ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
  ctx.beginPath();

  // Heart shape using bezier curves
  ctx.moveTo(heartCenterX, heartCenterY + heartSize * 0.7);
  ctx.bezierCurveTo(
    heartCenterX - heartSize * 1.3, heartCenterY + heartSize * 0.2,
    heartCenterX - heartSize * 0.8, heartCenterY - heartSize * 0.6,
    heartCenterX, heartCenterY - heartSize * 0.1
  );
  ctx.bezierCurveTo(
    heartCenterX + heartSize * 0.8, heartCenterY - heartSize * 0.6,
    heartCenterX + heartSize * 1.3, heartCenterY + heartSize * 0.2,
    heartCenterX, heartCenterY + heartSize * 0.7
  );
  ctx.fill();

  return canvas.toBuffer('image/png');
}

// Generate male placeholder avatar
function generateMalePlaceholder() {
  const canvas = createCanvas(SIZE, SIZE);
  const ctx = canvas.getContext('2d');

  // Background gradient - darker blue/purple tones
  const gradient = ctx.createLinearGradient(0, 0, SIZE, SIZE);
  gradient.addColorStop(0, '#5B52CC');  // Darker purple
  gradient.addColorStop(1, '#E05580');  // Darker pink/red
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, SIZE, SIZE);

  // Add subtle radial overlay for depth
  const radialGradient = ctx.createRadialGradient(
    SIZE / 2, SIZE / 2, 0,
    SIZE / 2, SIZE / 2, SIZE * 0.7
  );
  radialGradient.addColorStop(0, 'rgba(255, 255, 255, 0.1)');
  radialGradient.addColorStop(1, 'rgba(0, 0, 0, 0.15)');
  ctx.fillStyle = radialGradient;
  ctx.fillRect(0, 0, SIZE, SIZE);

  // Silhouette color
  const silhouetteColor = 'rgba(255, 255, 255, 0.9)';

  // Draw head (circle)
  const headRadius = SIZE * 0.15;
  const headCenterX = SIZE / 2;
  const headCenterY = SIZE * 0.30;

  ctx.fillStyle = silhouetteColor;
  ctx.beginPath();
  ctx.arc(headCenterX, headCenterY, headRadius, 0, Math.PI * 2);
  ctx.fill();

  // Draw shoulders (broader, more angular for male)
  const shoulderY = SIZE * 0.50;
  const shoulderWidth = SIZE * 0.55;
  const neckWidth = SIZE * 0.12;

  ctx.beginPath();
  // Left side
  ctx.moveTo(headCenterX - shoulderWidth / 2, SIZE);
  ctx.lineTo(headCenterX - shoulderWidth / 2, shoulderY + SIZE * 0.08);
  ctx.quadraticCurveTo(
    headCenterX - shoulderWidth / 2,
    shoulderY,
    headCenterX - shoulderWidth * 0.35,
    shoulderY
  );
  ctx.lineTo(headCenterX - neckWidth / 2, shoulderY);
  ctx.quadraticCurveTo(
    headCenterX - neckWidth / 2,
    shoulderY - SIZE * 0.05,
    headCenterX,
    shoulderY - SIZE * 0.05
  );
  // Right side (mirror)
  ctx.quadraticCurveTo(
    headCenterX + neckWidth / 2,
    shoulderY - SIZE * 0.05,
    headCenterX + neckWidth / 2,
    shoulderY
  );
  ctx.lineTo(headCenterX + shoulderWidth * 0.35, shoulderY);
  ctx.quadraticCurveTo(
    headCenterX + shoulderWidth / 2,
    shoulderY,
    headCenterX + shoulderWidth / 2,
    shoulderY + SIZE * 0.08
  );
  ctx.lineTo(headCenterX + shoulderWidth / 2, SIZE);
  ctx.closePath();
  ctx.fill();

  // Draw simple person icon below silhouette
  const iconCenterX = SIZE / 2;
  const iconCenterY = SIZE * 0.78;
  const iconScale = SIZE * 0.06;

  ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';

  // Small head
  ctx.beginPath();
  ctx.arc(iconCenterX, iconCenterY - iconScale * 1.2, iconScale * 0.6, 0, Math.PI * 2);
  ctx.fill();

  // Small body (simple rectangle with rounded top)
  ctx.beginPath();
  ctx.arc(iconCenterX, iconCenterY + iconScale * 0.3, iconScale, Math.PI, 0);
  ctx.lineTo(iconCenterX + iconScale, iconCenterY + iconScale * 1.2);
  ctx.lineTo(iconCenterX - iconScale, iconCenterY + iconScale * 1.2);
  ctx.closePath();
  ctx.fill();

  return canvas.toBuffer('image/png');
}

// Main execution
async function main() {
  const companionsDir = path.join(__dirname, '..', 'images', 'companions');

  // Ensure directory exists
  if (!fs.existsSync(companionsDir)) {
    fs.mkdirSync(companionsDir, { recursive: true });
  }

  console.log('Generating placeholder avatars...\n');

  // Generate female placeholder (PNG then convert to webp)
  const femalePngBuffer = generateFemalePlaceholder();
  const femalePath = path.join(companionsDir, 'placeholder-female.webp');
  await sharp(femalePngBuffer)
    .webp({ quality: 90 })
    .toFile(femalePath);
  console.log(`  Created: placeholder-female.webp (${SIZE}x${SIZE})`);

  // Generate male placeholder (PNG then convert to webp)
  const malePngBuffer = generateMalePlaceholder();
  const malePath = path.join(companionsDir, 'placeholder-male.webp');
  await sharp(malePngBuffer)
    .webp({ quality: 90 })
    .toFile(malePath);
  console.log(`  Created: placeholder-male.webp (${SIZE}x${SIZE})`);

  console.log('\nPlaceholder avatars generated successfully!');
}

main().catch(console.error);
