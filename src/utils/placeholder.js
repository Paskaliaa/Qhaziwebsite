// Generates a lightweight inline SVG placeholder image as a data URI.
// Swap the `src` on any <img> using this helper for a real asset once available —
// dimensions match the "Placeholder Assets & Dimensions" spec in the project brief.
export function placeholderImg({
  width,
  height,
  label,
  bg = '#F6E6C2',
  fg = '#6E2C2C',
  fontSize,
}) {
  const size = fontSize || Math.max(12, Math.min(width, height) * 0.09)
  const safeLabel = String(label).replace(/&/g, '&amp;').replace(/</g, '&lt;')
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
    <rect width="100%" height="100%" fill="${bg}"/>
    <rect x="1" y="1" width="${width - 2}" height="${height - 2}" fill="none" stroke="${fg}" stroke-opacity="0.35" stroke-width="1" stroke-dasharray="6 4"/>
    <text x="50%" y="50%" fill="${fg}" font-family="Inter, Arial, sans-serif" font-size="${size}" font-weight="600" text-anchor="middle" dominant-baseline="middle">${safeLabel}</text>
    <text x="50%" y="${'50%'}" dy="${size * 1.6}" fill="${fg}" fill-opacity="0.7" font-family="Inter, Arial, sans-serif" font-size="${size * 0.7}" text-anchor="middle" dominant-baseline="middle">${width}×${height}</text>
  </svg>`
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}
