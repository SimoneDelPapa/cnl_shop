/**
 * Ottimizza gli URL Cloudinary inserendo formato automatico (WebP/AVIF),
 * qualità automatica e ridimensionamento proporzionale.
 * Gli URL non-Cloudinary o già trasformati vengono restituiti invariati.
 */
export function ottimizzaImmagine(url, width = 600) {
  if (!url || typeof url !== 'string') return url;
  if (!url.includes('res.cloudinary.com') || !url.includes('/image/upload/')) {
    return url;
  }
  if (url.includes('/image/upload/f_auto')) {
    return url;
  }
  return url.replace('/image/upload/', `/image/upload/f_auto,q_auto,w_${width},c_limit/`);
}
