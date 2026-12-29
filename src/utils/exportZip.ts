import JSZip from 'jszip';
import { extractIdbId, isIdbImage, type ScrapbookContent } from '../types/content';
import { getAllImageRecords, getExtensionFromRecord } from './storage';

/**
 * Recursively clones content, finds every `idb:<id>` image reference actually used,
 * bundles those uploaded image blobs into `images/` inside the zip, and rewrites
 * their `src` values to `/images/<filename>` ready to drop straight into `public/`.
 */
export async function exportScrapbookZip(content: ScrapbookContent): Promise<{
  blob: Blob;
  filename: string;
  imageCount: number;
  missingCount: number;
}> {
  const zip = new JSZip();
  const cloned = structuredClone(content) as ScrapbookContent;

  const records = await getAllImageRecords();
  const recordById = new Map(records.map((r) => [r.id, r]));

  const usedMap = new Map<string, string>(); // idbId -> zip relative path (images/...)
  let missingCount = 0;
  let counter = 1;

  function rewriteNode(node: unknown): void {
    if (!node || typeof node !== 'object') return;
    if (Array.isArray(node)) {
      node.forEach(rewriteNode);
      return;
    }
    const obj = node as Record<string, unknown>;
    if (typeof obj.src === 'string' && isIdbImage(obj.src)) {
      const id = extractIdbId(obj.src);
      const existingPath = usedMap.get(id);
      if (existingPath) {
        obj.src = `/${existingPath}`;
      } else {
        const rec = recordById.get(id);
        if (rec) {
          const ext = getExtensionFromRecord(rec);
          const safeName = `photo-${counter}-${id.slice(0, 18)}.${ext}`;
          counter += 1;
          const relPath = `images/${safeName}`;
          usedMap.set(id, relPath);
          zip.file(relPath, rec.blob);
          obj.src = `/${relPath}`;
        } else {
          missingCount += 1;
        }
      }
    }
    for (const key of Object.keys(obj)) {
      if (key !== 'src') {
        rewriteNode(obj[key]);
      }
    }
  }

  rewriteNode(cloned);

  zip.file('content.json', JSON.stringify(cloned, null, 2));

  const readmeLines = [
    'Happy New Year 2027 — Exported Content Pack',
    '===========================================',
    '',
    'How to apply your edits to your website:',
    '1. Unzip this file.',
    '2. Copy content.json into your project\'s public/ folder (replace the old one).',
    usedMap.size > 0
      ? `3. Copy all ${usedMap.size} image(s) from the images/ folder into your project\'s public/images/ folder.`
      : '3. (No newly uploaded images in this export — all images use existing paths or URLs.)',
    '4. Refresh your site (or push to GitHub / redeploy to Vercel).',
    '',
    'Tip: Visitors without ?edit=true will now see your updated greeting!',
  ];
  zip.file('README.txt', readmeLines.join('\n'));

  const blob = await zip.generateAsync({ type: 'blob' });
  const dateStamp = new Date().toISOString().slice(0, 10);
  return {
    blob,
    filename: `new-year-2027-content-${dateStamp}.zip`,
    imageCount: usedMap.size,
    missingCount,
  };
}

export function triggerDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}
