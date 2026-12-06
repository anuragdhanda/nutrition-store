import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'

/**
 * One-off asset generator for the self-contained storefront prototype.
 * Creates local SVG packshots and editorial placeholders in /public/images.
 * Run with: node scripts/generate-assets.mjs
 */

const publicDir = resolve('public')

const INK = '#0A0A0A'
const PAPER = '#FFFFFF'
const SOFT = '#F5F5F4'
const LINE = '#E5E5E5'
const GOLD = '#C9A24B'

const palettes = [
  { body: '#0A0A0A', lid: '#242424', label: '#F5F2EB', labelText: '#0A0A0A', accent: GOLD, highlight: '#FFFFFF' },
  { body: '#E8E4DA', lid: '#D8D2C4', label: '#0A0A0A', labelText: '#FFFFFF', accent: GOLD, highlight: '#FFFFFF' },
  { body: '#1C1C1C', lid: '#2B2B2B', label: '#FFFFFF', labelText: '#0A0A0A', accent: GOLD, highlight: '#FFFFFF' },
  { body: '#F6F4EF', lid: '#E7E2D8', label: '#0A0A0A', labelText: '#FFFFFF', accent: GOLD, highlight: '#FFFFFF' },
]

function writeSvg(relativePath, content) {
  const target = resolve(publicDir, relativePath)
  mkdirSync(dirname(target), { recursive: true })
  writeFileSync(target, content)
}

function escapeXml(value) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}

function splitLines(text, max = 14, maxLines = 3) {
  const words = text.split(/\s+/)
  const lines = []
  let current = ''
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word
    if (candidate.length > max && current) {
      lines.push(current)
      current = word
    } else {
      current = candidate
    }
  }
  if (current) lines.push(current)
  return lines.slice(0, maxLines)
}

const defs = `
  <defs>
    <filter id="dropShadow" x="-30%" y="-30%" width="160%" height="180%">
      <feDropShadow dx="0" dy="22" stdDeviation="18" flood-color="#0A0A0A" flood-opacity="0.16"/>
    </filter>
    <filter id="softShadow" x="-30%" y="-30%" width="160%" height="180%">
      <feDropShadow dx="0" dy="10" stdDeviation="8" flood-color="#0A0A0A" flood-opacity="0.18"/>
    </filter>
  </defs>
`

/**
 * Draw a supplement vessel. The label stays art-directed but uses the mock
 * product name, flavour and net weight so every placeholder feels specific.
 */
function vessel({
  category,
  palette,
  name,
  brand,
  flavor,
  size,
  scale = 1,
  rotate = 0,
  x = 0,
  y = 0,
  shadow = true,
}) {
  const lines = splitLines(name, category === 'mass-gainer' ? 15 : 14, 3)
  const lineHeight = category === 'mass-gainer' ? 38 : 36

  const labelNameMarkup = (cx, firstLineY, fontSize, step, color = palette.labelText) =>
    lines
      .map(
        (line, index) =>
          `<text x="${cx}" y="${firstLineY + index * step}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="${fontSize}" font-weight="700" fill="${color}" letter-spacing="-0.8">${escapeXml(line)}</text>`,
      )
      .join('')

  const shadowMarkup = shadow
    ? '<ellipse cx="500" cy="882" rx="252" ry="34" fill="#0A0A0A" opacity="0.12"/>'
    : ''

  let body = ''
  let lid = ''
  let label = ''
  let details = ''

  if (category === 'fat-burners' || category === 'multivitamins' || category === 'ayurvedic-herbal') {
    const isJar = category === 'ayurvedic-herbal'
    const bodyY = isJar ? 400 : 340
    const bodyH = isJar ? 410 : 500
    const bodyX = isJar ? 310 : 348
    const bodyW = isJar ? 380 : 304
    body = `<rect x="${bodyX}" y="${bodyY}" width="${bodyW}" height="${bodyH}" rx="${isJar ? 52 : 72}" fill="${palette.body}"/>`
    lid = isJar
      ? `<rect x="292" y="350" width="416" height="92" rx="26" fill="${palette.lid}"/><rect x="330" y="338" width="340" height="24" rx="12" fill="${palette.body}" opacity="0.85"/>`
      : `<rect x="407" y="286" width="186" height="72" rx="16" fill="${palette.lid}"/><path d="M422 302h156M420 320h160" stroke="${palette.highlight}" stroke-opacity="0.12" stroke-width="3"/>`
    if (!isJar) {
      details = `<path d="M430 342h140v52h-140z" fill="${palette.body}"/>`
    }
    const labelX = isJar ? 345 : 372
    const labelY = isJar ? 452 : 442
    const labelW = isJar ? 310 : 256
    const labelH = isJar ? 278 : 300
    label = `
      <rect x="${labelX}" y="${labelY}" width="${labelW}" height="${labelH}" rx="10" fill="${palette.label}"/>
      <rect x="${labelX}" y="${labelY}" width="${labelW}" height="11" fill="${palette.accent}"/>
      <text x="${labelX + labelW / 2}" y="${labelY + 43}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="12" font-weight="700" fill="${palette.labelText}" letter-spacing="3">SHRI RAM NUTRITION</text>
      <text x="${labelX + labelW / 2}" y="${labelY + 66}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="10" fill="${palette.labelText}" opacity="0.55" letter-spacing="2">${escapeXml(brand.toUpperCase())}</text>
      <line x1="${labelX + 30}" y1="${labelY + 82}" x2="${labelX + labelW - 30}" y2="${labelY + 82}" stroke="${palette.labelText}" stroke-opacity="0.14"/>
      ${labelNameMarkup(labelX + labelW / 2, labelY + (isJar ? 122 : 130), isJar ? 23 : 26, isJar ? 27 : 30)}
      <text x="${labelX + labelW / 2}" y="${labelY + labelH - 64}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="11" fill="${palette.labelText}" opacity="0.75">${escapeXml(flavor)}</text>
      <rect x="${labelX + labelW / 2 - 42}" y="${labelY + labelH - 49}" width="84" height="25" rx="12" fill="${palette.labelText}"/>
      <text x="${labelX + labelW / 2}" y="${labelY + labelH - 32}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="10" font-weight="700" fill="${palette.label}">${escapeXml(size)}</text>
    `
  } else if (category === 'accessories') {
    body = `
      <path d="M386 330h228c22 0 40 18 40 40v392c0 36-26 66-62 70H408c-36-4-62-34-62-70V370c0-22 18-40 40-40z" fill="${palette.body}"/>
      <path d="M366 440h268v234H366z" fill="${palette.body}" opacity="0.7"/>
      <path d="M384 350h232" stroke="${palette.highlight}" stroke-opacity="0.16" stroke-width="8" stroke-linecap="round"/>
    `
    lid = `
      <rect x="354" y="260" width="292" height="96" rx="24" fill="${palette.lid}"/>
      <rect x="392" y="242" width="216" height="30" rx="15" fill="${palette.body}"/>
      <path d="M658 350c46 10 62 54 52 104-8 40-30 68-58 84" fill="none" stroke="${palette.body}" stroke-width="18" stroke-linecap="round"/>
    `
    label = `
      <rect x="402" y="458" width="196" height="196" rx="8" fill="${palette.label}"/>
      <rect x="402" y="458" width="196" height="9" fill="${palette.accent}"/>
      <text x="500" y="493" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="10" font-weight="700" fill="${palette.labelText}" letter-spacing="2.4">SHRI RAM</text>
      <text x="500" y="511" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="8" fill="${palette.labelText}" opacity="0.55" letter-spacing="2">NUTRITION</text>
      <text x="500" y="557" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="28" font-weight="700" fill="${palette.labelText}">SHAKER</text>
      <text x="500" y="581" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="12" fill="${palette.labelText}" opacity="0.6">${escapeXml(size)}</text>
      <line x1="432" y1="603" x2="568" y2="603" stroke="${palette.labelText}" stroke-opacity="0.2"/>
      <text x="500" y="626" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="9" font-weight="700" fill="${palette.labelText}" letter-spacing="1.5">LEAK PROOF</text>
    `
  } else {
    // Tubs: whey, mass gainer, creatine, pre-workout, BCAA.
    const isSmall = category === 'creatine' || category === 'pre-workout' || category === 'bcaa-eaa'
    const bodyX = isSmall ? 322 : 286
    const bodyY = isSmall ? 352 : 308
    const bodyW = isSmall ? 356 : 428
    const bodyH = isSmall ? 476 : 528
    const radius = isSmall ? 34 : 42
    body = `<rect x="${bodyX}" y="${bodyY}" width="${bodyW}" height="${bodyH}" rx="${radius}" fill="${palette.body}"/>`
    lid = `
      <rect x="${bodyX - 22}" y="${bodyY - 58}" width="${bodyW + 44}" height="82" rx="24" fill="${palette.lid}"/>
      <rect x="${bodyX + 18}" y="${bodyY - 76}" width="${bodyW - 36}" height="34" rx="17" fill="${palette.body}"/>
      <path d="M${bodyX + 34} ${bodyY - 26}h${bodyW - 68}" stroke="${palette.highlight}" stroke-opacity="0.13" stroke-width="3"/>
    `
    const labelX = isSmall ? 356 : 328
    const labelY = isSmall ? 416 : 390
    const labelW = isSmall ? 288 : 344
    const labelH = isSmall ? 330 : 350
    label = `
      <rect x="${labelX}" y="${labelY}" width="${labelW}" height="${labelH}" rx="10" fill="${palette.label}"/>
      <rect x="${labelX}" y="${labelY}" width="${labelW}" height="12" fill="${palette.accent}"/>
      <text x="${labelX + labelW / 2}" y="${labelY + 48}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="13" font-weight="700" fill="${palette.labelText}" letter-spacing="3.3">SHRI RAM NUTRITION</text>
      <text x="${labelX + labelW / 2}" y="${labelY + 72}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="10" fill="${palette.labelText}" opacity="0.55" letter-spacing="2">${escapeXml(brand.toUpperCase())}</text>
      <line x1="${labelX + 32}" y1="${labelY + 88}" x2="${labelX + labelW - 32}" y2="${labelY + 88}" stroke="${palette.labelText}" stroke-opacity="0.14"/>
      ${labelNameMarkup(labelX + labelW / 2, labelY + 135, 30, 34)}
      <text x="${labelX + labelW / 2}" y="${labelY + labelH - 66}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="12" fill="${palette.labelText}" opacity="0.8">${escapeXml(flavor)}</text>
      <rect x="${labelX + labelW / 2 - 46}" y="${labelY + labelH - 49}" width="92" height="26" rx="13" fill="${palette.labelText}"/>
      <text x="${labelX + labelW / 2}" y="${labelY + labelH - 31}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="11" font-weight="700" fill="${palette.label}">${escapeXml(size)}</text>
    `
    details = `
      <rect x="${bodyX + 18}" y="${bodyY + 18}" width="15" height="${bodyH - 36}" rx="8" fill="${palette.highlight}" opacity="0.09"/>
      <text x="${bodyX + bodyW - 28}" y="${bodyY + bodyH - 22}" text-anchor="end" font-family="Arial, Helvetica, sans-serif" font-size="9" fill="${palette.labelText}" opacity="0" letter-spacing="1">BATCH CHECKED</text>
    `
  }

  return `
    <g transform="translate(${x} ${y}) rotate(${rotate} 500 500) scale(${scale})" ${shadow ? 'filter="url(#dropShadow)"' : ''}>
      ${shadowMarkup}
      ${body}
      ${details}
      ${lid}
      ${label}
    </g>
  `
}

const products = [
  ['p01', 'Gold Standard Whey', 'Optimum Nutrition', 'whey-protein', 'Double Rich Chocolate', '1 kg', '24G', 'PROTEIN'],
  ['p02', 'Serious Mass', 'Optimum Nutrition', 'mass-gainer', 'Chocolate', '3 kg', '1,250', 'KCAL'],
  ['p03', 'Biozyme Whey', 'MuscleBlaze', 'whey-protein', 'Rich Chocolate', '1 kg', '25G', 'PROTEIN'],
  ['p04', 'ISO100 Isolate', 'Dymatize', 'whey-protein', 'Gourmet Chocolate', '1 kg', '25G', 'PROTEIN'],
  ['p05', 'Muscle Mass', 'Labrada', 'mass-gainer', 'Chocolate', '3 kg', '52G', 'PROTEIN'],
  ['p06', 'Nitric Whey', 'Bigmuscles', 'whey-protein', 'Chocolate', '1 kg', '24G', 'PROTEIN'],
  ['p07', 'Avvatar Whey', 'Avvatar', 'whey-protein', 'Malai Kulfi', '1 kg', '25G', 'PROTEIN'],
  ['p08', 'Gold Whey', 'Nakpro', 'whey-protein', 'Double Chocolate', '1 kg', '24G', 'PROTEIN'],
  ['p09', 'Fast Creatine', 'Fast&Up', 'creatine', 'Unflavoured', '100 g', '3G', 'CREATINE'],
  ['p10', 'ON Creatine', 'Optimum Nutrition', 'creatine', 'Unflavoured', '250 g', '5G', 'CREATINE'],
  ['p11', 'Igniter Pre', 'MuscleBlaze', 'pre-workout', 'Fruit Punch', '300 g', '200', 'CAFFEINE'],
  ['p12', 'AMP Gold Whey', 'GNC', 'whey-protein', 'Vanilla', '1 kg', '24G', 'PROTEIN'],
  ['p13', 'Isopure Zero', 'Isopure', 'whey-protein', 'Vanilla', '1 kg', '50G', 'PROTEIN'],
  ['p14', 'Impact Isolate', 'MyProtein', 'whey-protein', 'Chocolate', '1 kg', '23G', 'PROTEIN'],
  ['p15', 'Wellcore Isolate', 'Wellcore', 'whey-protein', 'Cafe Mocha', '1 kg', '27G', 'PROTEIN'],
  ['p16', 'OZiva Plant Protein', 'OZiva', 'whey-protein', 'Chocolate', '500 g', '20G', 'PROTEIN'],
  ['p17', 'Fast BCAA', 'Fast&Up', 'bcaa-eaa', 'Watermelon', '250 g', '7G', 'BCAA'],
  ['p18', 'Scitron BCAA', 'Scitron', 'bcaa-eaa', 'Green Apple', '250 g', '7G', 'BCAA'],
  ['p19', 'NitroTech Whey', 'MuscleTech', 'whey-protein', 'Milk Chocolate', '1 kg', '30G', 'PROTEIN'],
  ['p20', 'GNC Burn 60', 'GNC', 'fat-burners', 'Unflavoured', '60 caps', '60', 'CAPS'],
  ['p21', 'Himalaya AyurSlim', 'Himalaya', 'ayurvedic-herbal', 'Unflavoured', '60 caps', '100%', 'AYURVEDA'],
  ['p22', 'Kapiva Get Slim', 'Kapiva', 'ayurvedic-herbal', 'Unflavoured', '500 ml', '100%', 'HERBAL'],
  ['p23', 'OZiva Fat Burner', 'OZiva', 'fat-burners', 'Unflavoured', '60 caps', 'PLANT', 'BASED'],
  ['p24', 'Wellcore Multi', 'Wellcore', 'multivitamins', 'Unflavoured', '60 tabs', '23', 'VITAMINS'],
  ['p25', 'Fast&Up Vitalize', 'Fast&Up', 'multivitamins', 'Unflavoured', '60 tabs', 'DAILY', 'ENERGY'],
  ['p26', 'Sri Sri Ashwagandha', 'Sri Sri Tattva', 'ayurvedic-herbal', 'Unflavoured', '60 caps', '500', 'MG'],
  ['p27', 'Bigmuscles Shaker', 'Bigmuscles', 'accessories', 'Black', '700 ml', 'BPA', 'FREE'],
  ['p28', 'SR Steel Shaker', 'Shri Ram Nutrition', 'accessories', 'Steel', '750 ml', 'STEEL', 'BUILT'],
  ['p29', 'Peanut Butter', 'Nakpro', 'accessories', 'Creamy', '1 kg', '28G', 'PROTEIN'],
  ['p30', 'MyProtein Clear', 'MyProtein', 'whey-protein', 'Orange', '500 g', '20G', 'PROTEIN'],
  ['p31', 'Labrada Lean Body', 'Labrada', 'whey-protein', 'Chocolate', '1 kg', 'MEAL', 'REPLACE'],
  ['p32', 'GNC Weight Gainer', 'GNC', 'mass-gainer', 'Chocolate', '3 kg', 'HIGH', 'CALORIE'],
  ['p33', 'MB Mass XXL', 'MuscleBlaze', 'mass-gainer', 'Kesar Pista', '5 kg', 'HIGH', 'CALORIE'],
  ['p34', 'Fast&Up Reload', 'Fast&Up', 'bcaa-eaa', 'Lemon', '250 g', 'ELECTRO', 'LYTES'],
  ['p35', 'Nakpro Concentrate', 'Nakpro', 'whey-protein', 'Chocolate', '1 kg', '24G', 'PROTEIN'],
]

// Primary packshots and stylised detail images.
products.forEach(([id, name, brand, category, flavor, size, metric, metricLabel], index) => {
  const palette = palettes[index % palettes.length]
  const primary = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" role="img" aria-label="${escapeXml(`${brand} ${name} packshot`)}">
    ${defs}
    <ellipse cx="500" cy="870" rx="286" ry="42" fill="#0A0A0A" opacity="0.05"/>
    <circle cx="500" cy="500" r="356" fill="${index % 2 === 0 ? '#ECE9E2' : '#F1EFE9'}" opacity="0.7"/>
    <line x1="90" y1="855" x2="910" y2="855" stroke="#0A0A0A" stroke-opacity="0.09"/>
    <text x="90" y="900" font-family="Arial, Helvetica, sans-serif" font-size="12" fill="#0A0A0A" opacity="0.42" letter-spacing="3">SHRI RAM NUTRITION / NARWANA</text>
    <text x="912" y="900" text-anchor="end" font-family="Arial, Helvetica, sans-serif" font-size="12" fill="#0A0A0A" opacity="0.42" letter-spacing="2">${escapeXml(size.toUpperCase())}</text>
    ${vessel({ category, palette, name, brand, flavor, size })}
  </svg>`
  writeSvg(`images/products/${id}.svg`, primary)

  const detailPalette = { ...palette, body: palette.body, lid: palette.lid }
  const detail = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" role="img" aria-label="${escapeXml(`${name} detail`)}">
    ${defs}
    <rect width="1000" height="1000" fill="#0A0A0A"/>
    <text x="80" y="176" font-family="Arial, Helvetica, sans-serif" font-size="15" font-weight="700" fill="${GOLD}" letter-spacing="4">SHRI RAM NUTRITION</text>
    <line x1="80" y1="205" x2="920" y2="205" stroke="#FFFFFF" stroke-opacity="0.16"/>
    <text x="918" y="176" text-anchor="end" font-family="Arial, Helvetica, sans-serif" font-size="13" fill="#FFFFFF" opacity="0.45" letter-spacing="2">${escapeXml(brand.toUpperCase())}</text>
    <circle cx="748" cy="314" r="194" fill="${GOLD}" opacity="0.12"/>
    ${vessel({ category, palette: detailPalette, name, brand, flavor, size, scale: 0.76, x: 72, y: 150, rotate: -4 })}
    <text x="78" y="850" font-family="Arial, Helvetica, sans-serif" font-size="122" font-weight="700" fill="#FFFFFF" letter-spacing="-4">${escapeXml(metric)}</text>
    <text x="82" y="890" font-family="Arial, Helvetica, sans-serif" font-size="22" font-weight="700" fill="${GOLD}" letter-spacing="5">${escapeXml(metricLabel)}</text>
    <text x="920" y="876" text-anchor="end" font-family="Arial, Helvetica, sans-serif" font-size="13" fill="#FFFFFF" opacity="0.5">BATCH CHECKED</text>
    <text x="920" y="900" text-anchor="end" font-family="Arial, Helvetica, sans-serif" font-size="13" fill="#FFFFFF" opacity="0.5">100% AUTHENTIC</text>
  </svg>`
  writeSvg(`images/products/${id}-alt.svg`, detail)
})

// Category tiles reuse the package language with a single hero product per category.
const categorySource = {
  'whey-protein': ['Whey Protein', 'Optimum Nutrition', 'Double Rich Chocolate', '1 kg', 'PROTEIN'],
  'mass-gainer': ['Mass Gainer', 'Optimum Nutrition', 'Chocolate', '3 kg', 'CALORIE'],
  creatine: ['Creatine', 'Fast&Up', 'Unflavoured', '100 g', 'CREATINE'],
  'pre-workout': ['Pre-Workout', 'MuscleBlaze', 'Fruit Punch', '300 g', 'ENERGY'],
  'bcaa-eaa': ['BCAA / EAA', 'Fast&Up', 'Watermelon', '250 g', 'RECOVERY'],
  'fat-burners': ['Fat Burner', 'GNC', 'Unflavoured', '60 caps', 'LEAN'],
  multivitamins: ['Multivitamin', 'Wellcore', 'Unflavoured', '60 tabs', 'DAILY'],
  'ayurvedic-herbal': ['Ayurvedic', 'Himalaya', 'Unflavoured', '60 caps', 'HERBAL'],
  accessories: ['Accessories', 'Shri Ram Nutrition', 'Black', '700 ml', 'TRAIN'],
}

Object.entries(categorySource).forEach(([category, data], index) => {
  const [name, brand, flavor, size, metric] = data
  const palette = palettes[(index + 1) % palettes.length]
  writeSvg(
    `images/categories/${category}.svg`,
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800" role="img" aria-label="${escapeXml(name)} category">
      ${defs}
      <rect width="800" height="800" fill="${index % 2 === 0 ? '#EEEBE4' : '#F6F4EF'}"/>
      <circle cx="400" cy="390" r="290" fill="${index % 3 === 0 ? '#0A0A0A' : '#FFFFFF'}" opacity="${index % 3 === 0 ? '0.04' : '0.58'}"/>
      <text x="64" y="90" font-family="Arial, Helvetica, sans-serif" font-size="13" font-weight="700" fill="#0A0A0A" letter-spacing="3">SHRI RAM NUTRITION</text>
      <text x="736" y="90" text-anchor="end" font-family="Arial, Helvetica, sans-serif" font-size="12" fill="#0A0A0A" opacity="0.45" letter-spacing="2">${escapeXml(metric)}</text>
      <g transform="translate(-100 -105) scale(1.02)">
        ${vessel({ category, palette, name, brand, flavor, size })}
      </g>
      <line x1="64" y1="712" x2="736" y2="712" stroke="#0A0A0A" stroke-opacity="0.12"/>
    </svg>`,
  )
})

// Goal imagery for the two large category cards.
writeSvg(
  'images/goals/gain.svg',
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" role="img" aria-label="Weight gain supplements">
    ${defs}
    <rect width="1000" height="1000" fill="#0A0A0A"/>
    <circle cx="650" cy="420" r="315" fill="${GOLD}" opacity="0.12"/>
    <text x="54" y="112" font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="700" fill="${GOLD}" letter-spacing="4">BUILD SIZE</text>
    <text x="54" y="860" font-family="Arial, Helvetica, sans-serif" font-size="168" font-weight="700" fill="#FFFFFF" opacity="0.08" letter-spacing="-8">GAIN</text>
    ${vessel({ category: 'mass-gainer', palette: palettes[0], name: 'Serious Mass', brand: 'Optimum Nutrition', flavor: 'Chocolate', size: '3 kg', scale: 0.72, x: -55, y: 110, rotate: -7 })}
    ${vessel({ category: 'whey-protein', palette: palettes[3], name: 'Gold Standard', brand: 'Optimum Nutrition', flavor: 'Vanilla', size: '1 kg', scale: 0.56, x: 390, y: 280, rotate: 6 })}
    ${vessel({ category: 'creatine', palette: palettes[2], name: 'Creatine', brand: 'Fast&Up', flavor: 'Unflavoured', size: '100 g', scale: 0.4, x: 610, y: 575, rotate: -5 })}
    <text x="56" y="930" font-family="Arial, Helvetica, sans-serif" font-size="13" fill="#FFFFFF" opacity="0.45" letter-spacing="3">MASS / WHEY / CREATINE</text>
  </svg>`,
)

writeSvg(
  'images/goals/loss.svg',
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" role="img" aria-label="Weight loss supplements">
    ${defs}
    <rect width="1000" height="1000" fill="#F5F5F4"/>
    <circle cx="620" cy="390" r="310" fill="#FFFFFF"/>
    <circle cx="690" cy="290" r="150" fill="${GOLD}" opacity="0.18"/>
    <text x="54" y="112" font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="700" fill="#0A0A0A" letter-spacing="4">GET LEAN</text>
    <text x="54" y="860" font-family="Arial, Helvetica, sans-serif" font-size="168" font-weight="700" fill="#0A0A0A" opacity="0.06" letter-spacing="-8">LOSE</text>
    ${vessel({ category: 'whey-protein', palette: palettes[1], name: 'ISO100 Isolate', brand: 'Dymatize', flavor: 'Vanilla', size: '1 kg', scale: 0.66, x: -40, y: 165, rotate: -5 })}
    ${vessel({ category: 'fat-burners', palette: palettes[0], name: 'Burn 60', brand: 'GNC', flavor: 'Unflavoured', size: '60 caps', scale: 0.53, x: 390, y: 305, rotate: 7 })}
    ${vessel({ category: 'multivitamins', palette: palettes[2], name: 'Daily Multi', brand: 'Wellcore', flavor: 'Unflavoured', size: '60 tabs', scale: 0.37, x: 620, y: 630, rotate: -4 })}
    <text x="56" y="930" font-family="Arial, Helvetica, sans-serif" font-size="13" fill="#0A0A0A" opacity="0.5" letter-spacing="3">ISOLATE / FAT BURNER / DAILY</text>
  </svg>`,
)

// Editorial hero artwork.
writeSvg(
  'images/hero.svg',
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1100 1250" role="img" aria-label="Premium supplement collection from Shri Ram Nutrition">
    ${defs}
    <rect width="1100" height="1250" fill="#ECE9E2"/>
    <circle cx="780" cy="410" r="440" fill="#FFFFFF"/>
    <circle cx="780" cy="410" r="300" fill="none" stroke="#0A0A0A" stroke-opacity="0.09" stroke-width="2"/>
    <circle cx="780" cy="410" r="210" fill="none" stroke="${GOLD}" stroke-opacity="0.55" stroke-width="2"/>
    <text x="64" y="110" font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="700" fill="#0A0A0A" letter-spacing="4">THE RESULT STACK</text>
    <text x="64" y="150" font-family="Arial, Helvetica, sans-serif" font-size="12" fill="#0A0A0A" opacity="0.5" letter-spacing="2">SELECTED BY COACHES. CHECKED BY HAND.</text>
    <text x="1060" y="110" text-anchor="end" font-family="Arial, Helvetica, sans-serif" font-size="12" fill="#0A0A0A" opacity="0.45" letter-spacing="2">SINCE 2018</text>
    <text x="1040" y="1160" text-anchor="end" font-family="Arial, Helvetica, sans-serif" font-size="146" font-weight="700" fill="#0A0A0A" opacity="0.045" letter-spacing="-8">SRN</text>
    ${vessel({ category: 'whey-protein', palette: palettes[3], name: 'Gold Standard', brand: 'Optimum Nutrition', flavor: 'Double Rich Chocolate', size: '1 kg', scale: 0.75, x: 450, y: 490, rotate: 7 })}
    ${vessel({ category: 'mass-gainer', palette: palettes[0], name: 'Serious Mass', brand: 'Optimum Nutrition', flavor: 'Chocolate', size: '3 kg', scale: 0.94, x: 14, y: 190, rotate: -6 })}
    ${vessel({ category: 'creatine', palette: palettes[2], name: 'Creatine', brand: 'Fast&Up', flavor: 'Unflavoured', size: '100 g', scale: 0.45, x: 620, y: 740, rotate: -4 })}
    <g transform="translate(92 980)">
      <rect width="326" height="76" rx="38" fill="#0A0A0A"/>
      <circle cx="38" cy="38" r="12" fill="${GOLD}"/>
      <text x="62" y="45" font-family="Arial, Helvetica, sans-serif" font-size="15" font-weight="700" fill="#FFFFFF" letter-spacing="1.2">100% AUTHENTIC STOCK</text>
    </g>
    <line x1="64" y1="1150" x2="1036" y2="1150" stroke="#0A0A0A" stroke-opacity="0.15"/>
    <text x="64" y="1195" font-family="Arial, Helvetica, sans-serif" font-size="12" fill="#0A0A0A" opacity="0.5" letter-spacing="3">WHEY / MASS / CREATINE</text>
  </svg>`,
)

// Customer result placeholders.
const resultNames = ['Rohit', 'Pooja', 'Amit', 'Sneha', 'Sandeep', 'Manisha', 'Vikas', 'Kavita']
const resultGoals = ['+8 KG', '-7 KG', '+6 KG', '-9 KG', '+11 KG', '-5 KG', '+7 KG', '-6 KG']
resultNames.forEach((name, index) => {
  const dark = index % 2 === 0
  const bg = dark ? '#151515' : '#E7E3DA'
  const fg = dark ? '#F5F5F4' : '#0A0A0A'
  const subtle = dark ? '#262626' : '#D5CFC2'
  writeSvg(
    `images/results/result-${String(index + 1).padStart(2, '0')}.svg`,
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000" role="img" aria-label="${name}'s transformation video thumbnail">
      <rect width="800" height="1000" fill="${bg}"/>
      <circle cx="400" cy="385" r="272" fill="${subtle}"/>
      <circle cx="400" cy="340" r="102" fill="${fg}" opacity="0.9"/>
      <path d="M184 820c26-190 103-292 216-292s190 102 216 292z" fill="${fg}" opacity="0.9"/>
      <path d="M238 1000c28-162 84-246 162-246s134 84 162 246" fill="none" stroke="${GOLD}" stroke-width="8"/>
      <line x1="58" y1="98" x2="742" y2="98" stroke="${fg}" stroke-opacity="0.25"/>
      <text x="58" y="75" font-family="Arial, Helvetica, sans-serif" font-size="13" font-weight="700" fill="${GOLD}" letter-spacing="3">REAL RESULT / ${String(index + 1).padStart(2, '0')}</text>
      <text x="742" y="75" text-anchor="end" font-family="Arial, Helvetica, sans-serif" font-size="12" fill="${fg}" opacity="0.5" letter-spacing="2">NARWANA</text>
      <text x="58" y="920" font-family="Arial, Helvetica, sans-serif" font-size="98" font-weight="700" fill="${fg}" letter-spacing="-4">${resultGoals[index]}</text>
      <text x="62" y="958" font-family="Arial, Helvetica, sans-serif" font-size="13" fill="${fg}" opacity="0.55" letter-spacing="3">${name.toUpperCase()} / SHRI RAM NUTRITION</text>
    </svg>`,
  )
})

// Instagram tiles.
const instagramTiles = [
  ['NO SHORTCUTS.', 'Consistency over hype', '#0A0A0A', '#FFFFFF', '#C9A24B'],
  ['REAL RESULTS.', 'Transformations, not filters', '#F5F5F4', '#0A0A0A', '#C9A24B'],
  ['EARN IT.', 'Train / eat / recover', '#171717', '#F5F5F4', '#C9A24B'],
  ['STAY LEAN.', 'Simple habits that work', '#E8E4DA', '#0A0A0A', '#0A0A0A'],
  ['BUILD UP.', 'Size with a plan', '#0A0A0A', '#F5F5F4', '#C9A24B'],
  ['SHOW UP.', 'The store, every day', '#F5F5F4', '#0A0A0A', '#C9A24B'],
]
instagramTiles.forEach(([headline, subline, bg, fg, accent], index) => {
  writeSvg(
    `images/instagram/ig-${index + 1}.svg`,
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800" role="img" aria-label="${headline} Instagram tile">
      <rect width="800" height="800" fill="${bg}"/>
      <circle cx="${index % 2 === 0 ? 620 : 170}" cy="${index % 2 === 0 ? 220 : 610}" r="230" fill="${accent}" opacity="0.12"/>
      <circle cx="${index % 2 === 0 ? 630 : 180}" cy="${index % 2 === 0 ? 220 : 610}" r="170" fill="none" stroke="${accent}" stroke-width="2"/>
      <text x="58" y="78" font-family="Arial, Helvetica, sans-serif" font-size="12" font-weight="700" fill="${fg}" opacity="0.55" letter-spacing="3">SHRI RAM NUTRITION</text>
      <text x="58" y="646" font-family="Arial, Helvetica, sans-serif" font-size="${headline.length > 12 ? '72' : '92'}" font-weight="700" fill="${fg}" letter-spacing="-3">${headline}</text>
      <text x="60" y="690" font-family="Arial, Helvetica, sans-serif" font-size="15" fill="${fg}" opacity="0.55" letter-spacing="1.5">${subline}</text>
      <line x1="58" y1="724" x2="742" y2="724" stroke="${fg}" stroke-opacity="0.18"/>
      <text x="742" y="766" text-anchor="end" font-family="Arial, Helvetica, sans-serif" font-size="12" fill="${fg}" opacity="0.45" letter-spacing="2">@SHRI RAM.NUTRITION</text>
    </svg>`,
  )
})

// Blog / diet-plan artwork.
const blogTiles = [
  ['GAIN', 'Weight gain basics', '#0A0A0A', '#F5F5F4', '01'],
  ['LOSE', 'Fat loss without muscle loss', '#E8E4DA', '#0A0A0A', '02'],
  ['EAT', 'High-protein Indian meals', '#F5F5F4', '#0A0A0A', '03'],
  ['LIFT', 'Creatine, explained', '#151515', '#F5F5F4', '04'],
  ['TRAIN', 'A beginner training split', '#E8E4DA', '#0A0A0A', '05'],
  ['REST', 'Why sleep matters', '#0A0A0A', '#F5F5F4', '06'],
]
const blogFiles = ['weight-gain', 'weight-loss', 'veg-protein', 'creatine', 'training', 'recovery']
blogTiles.forEach(([word, label, bg, fg, number], index) => {
  writeSvg(
    `images/blog/${blogFiles[index]}.svg`,
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" role="img" aria-label="${label}">
      <rect width="1200" height="800" fill="${bg}"/>
      <circle cx="${index % 2 === 0 ? 950 : 250}" cy="${index % 2 === 0 ? 220 : 610}" r="280" fill="${GOLD}" opacity="0.12"/>
      <text x="64" y="104" font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="700" fill="${fg}" opacity="0.6" letter-spacing="4">THE SRN JOURNAL / ${number}</text>
      <text x="58" y="494" font-family="Arial, Helvetica, sans-serif" font-size="222" font-weight="700" fill="${fg}" letter-spacing="-10">${word}</text>
      <line x1="64" y1="590" x2="1136" y2="590" stroke="${fg}" stroke-opacity="0.18"/>
      <text x="64" y="650" font-family="Arial, Helvetica, sans-serif" font-size="24" fill="${fg}" opacity="0.72" letter-spacing="1">${label}</text>
      <text x="1136" y="720" text-anchor="end" font-family="Arial, Helvetica, sans-serif" font-size="13" fill="${fg}" opacity="0.45" letter-spacing="2">SHRI RAM NUTRITION / NARWANA</text>
    </svg>`,
  )
})

// Stylised map placeholder for the store visit section.
writeSvg(
  'images/map.svg',
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" role="img" aria-label="Stylised map placeholder showing Shri Ram Nutrition in Narwana">
    <rect width="1200" height="800" fill="#EDEAE3"/>
    <g fill="#F8F7F4" stroke="#DDD8CD" stroke-width="2">
      <rect x="56" y="54" width="240" height="146" rx="8"/>
      <rect x="340" y="54" width="250" height="146" rx="8"/>
      <rect x="640" y="54" width="190" height="146" rx="8"/>
      <rect x="882" y="54" width="262" height="146" rx="8"/>
      <rect x="56" y="256" width="240" height="178" rx="8"/>
      <rect x="340" y="256" width="250" height="178" rx="8"/>
      <rect x="640" y="256" width="190" height="178" rx="8"/>
      <rect x="882" y="256" width="262" height="178" rx="8"/>
      <rect x="56" y="484" width="240" height="234" rx="8"/>
      <rect x="340" y="484" width="250" height="234" rx="8"/>
      <rect x="640" y="484" width="190" height="234" rx="8"/>
      <rect x="882" y="484" width="262" height="234" rx="8"/>
    </g>
    <path d="M0 222h1200M0 456h1200M316 0v800M618 0v800M854 0v800" stroke="#FFFFFF" stroke-width="28"/>
    <path d="M0 222h1200M0 456h1200M316 0v800M618 0v800M854 0v800" stroke="#D7D2C7" stroke-width="2"/>
    <path d="M0 742c140-80 270-104 420-58s284 48 430-8 242-76 350-52" fill="none" stroke="#C9C3B7" stroke-width="10"/>
    <text x="64" y="200" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#0A0A0A" opacity="0.4" letter-spacing="3">NARWANA / JIND</text>
    <text x="64" y="430" font-family="Arial, Helvetica, sans-serif" font-size="12" fill="#0A0A0A" opacity="0.35" letter-spacing="2">MAIN MARKET ROAD</text>
    <text x="1128" y="760" text-anchor="end" font-family="Arial, Helvetica, sans-serif" font-size="12" fill="#0A0A0A" opacity="0.35" letter-spacing="2">MAP PLACEHOLDER</text>
    <g transform="translate(618 414)">
      <circle r="52" fill="#0A0A0A" opacity="0.14"/>
      <path d="M0-56c-27 0-48 21-48 48 0 37 48 76 48 76s48-39 48-76c0-27-21-48-48-48z" fill="#0A0A0A"/>
      <circle cy="-8" r="17" fill="${GOLD}"/>
      <rect x="-163" y="66" width="326" height="62" rx="31" fill="#0A0A0A"/>
      <text x="0" y="104" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="15" font-weight="700" fill="#FFFFFF" letter-spacing="1">SHRI RAM NUTRITION</text>
    </g>
  </svg>`,
)

// Small favicon matching the monogram logo.
writeSvg(
  '../favicon.svg',
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
    <circle cx="32" cy="32" r="31" fill="#0A0A0A" stroke="#C9A24B" stroke-width="2"/>
    <text x="32" y="41" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="24" font-weight="700" fill="#FFFFFF" letter-spacing="-1">SR</text>
  </svg>`,
)

console.log('Generated local product and editorial artwork.')
