// Fails if the built site or the git history holds private data.
// Run from the repository root after a build. Matches are never printed, only their place and rule.
import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { getDocument, VerbosityLevel } from 'pdfjs-dist/legacy/build/pdf.mjs';
import sharp from 'sharp';

// Patterns are assembled from fragments, so that this file does not match itself.
const commitEmail = ['25612590+thebsk', 'users.noreply.github.com'].join('@');
const publicGmail = ['buraksinankarabulut', 'gmail.com'].join('@');
const gmail = new RegExp(['[\\w.%+-]+', '@', 'gmail', '\\.com'].join(''), 'gi');

const gap = '[\\s().\\u2010-\\u2015-]*';
const digits = (count) => `(?:${gap}\\d){${count}}`;
const rules = [
  ['phone number (country code)', new RegExp(`\\+${gap}9${gap}0${digits(10)}`)],
  ['phone number (mobile prefix)', new RegExp(`(?<![\\w.#])(?:0${gap})?${'55'}3${digits(7)}(?!\\w)`)],
  ['district name', new RegExp(['serd', '[iİ]', 'van'].join(''), 'i')],
  ['province name', new RegExp(['sak', 'arya'].join(''), 'i')],
  ['private folder name', new RegExp(['career', 'ops'].join('_'), 'i')],
];

const findings = [];
const notRead = [];
const report = (place, rule) => findings.push(`${place}: ${rule}`);

function checkText(place, text) {
  for (const [rule, pattern] of rules) if (pattern.test(text)) report(place, rule);
  if ((text.match(gmail) ?? []).some((found) => found.toLowerCase() !== publicGmail)) report(place, 'private Gmail address');
}

async function checkPdf(place, buffer) {
  const pdf = await getDocument({ data: new Uint8Array(buffer), verbosity: VerbosityLevel.ERRORS }).promise;
  const { info, metadata } = await pdf.getMetadata();
  const parts = [JSON.stringify(info), metadata?.getRaw() ?? ''];
  for (let number = 1; number <= pdf.numPages; number++) {
    const page = await pdf.getPage(number);
    const { items } = await page.getTextContent();
    parts.push(items.map((item) => item.str + (item.hasEOL ? '\n' : '')).join(''));
    // Link targets (mailto:, tel:) are not part of the page text.
    for (const annotation of await page.getAnnotations()) parts.push(annotation.url ?? annotation.unsafeUrl ?? '');
  }
  await pdf.loadingTask.destroy();
  checkText(place, parts.join('\n'));
}

// True if the EXIF block's first directory points to a GPS directory.
function hasGpsDirectory(exif) {
  const tiff = exif.subarray(exif.toString('latin1', 0, 4) === 'Exif' ? 6 : 0);
  const little = tiff.toString('latin1', 0, 2) === 'II';
  const u16 = (at) => (little ? tiff.readUInt16LE(at) : tiff.readUInt16BE(at));
  const directory = little ? tiff.readUInt32LE(4) : tiff.readUInt32BE(4);
  return Array.from({ length: u16(directory) }, (_, i) => u16(directory + 2 + i * 12)).includes(0x8825);
}

async function checkImage(place, buffer) {
  const { exif, xmp, comments = [] } = await sharp(buffer).metadata();
  const xmpText = xmp?.toString('utf8') ?? '';
  if ((exif && hasGpsDirectory(exif)) || /GPSL(atitude|ongitude)/.test(xmpText)) report(place, 'GPS position in image');
  const exifText = exif?.toString('latin1').match(/[ -~]{4,}/g) ?? [];
  checkText(place, [...exifText, xmpText, ...comments.map((comment) => comment.text)].join('\n'));
}

const startsWith = (buffer, magic, at = 0) => buffer.toString('latin1', at, at + magic.length) === magic;
const isImage = (buffer) =>
  ['\xff\xd8\xff', '\x89PNG', 'GIF8', 'II*\0', 'MM\0*'].some((magic) => startsWith(buffer, magic)) ||
  startsWith(buffer, 'WEBP', 8) || startsWith(buffer, 'ftypavif', 4) || startsWith(buffer, 'ftypheic', 4);

async function checkFile(place, buffer) {
  checkText(`${place} (file name)`, place);
  try {
    if (startsWith(buffer, '%PDF')) await checkPdf(place, buffer);
    else if (isImage(buffer)) await checkImage(place, buffer);
    else if (startsWith(buffer, 'wOF2')) notRead.push(place);
    else if (buffer.includes(0)) report(place, 'binary file of a kind this script cannot read');
    else checkText(place, buffer.toString('utf8'));
  } catch (error) {
    report(place, `could not be read (${error.message})`);
  }
}

const git = (...args) => execFileSync('git', args, { maxBuffer: 1 << 30 });
const gitText = (...args) => git(...args).toString('utf8');

// The built site.
const built = readdirSync('dist', { recursive: true, withFileTypes: true })
  .filter((entry) => entry.isFile())
  .map((entry) => join(entry.parentPath, entry.name));
for (const path of built) await checkFile(path, readFileSync(path));

// Every file version in the history. The diff text below leaves out the content of binary files.
if (gitText('rev-parse', '--is-shallow-repository').trim() === 'true')
  report('git history', 'shallow clone, the full history is needed');
const blobs = new Map();
for (const line of gitText('rev-list', '--objects', '--all').split('\n')) {
  const [id, ...path] = line.split(' ');
  if (path.length && gitText('cat-file', '-t', id).trim() === 'blob') blobs.set(id, path.join(' '));
}
for (const [id, path] of blobs) await checkFile(`history ${id.slice(0, 8)} ${path}`, git('cat-file', 'blob', id));

// Commit by commit: names, emails, message and diff.
const commits = gitText('rev-list', '--all').split('\n').filter(Boolean);
for (const id of commits) {
  const place = `commit ${id.slice(0, 8)}`;
  const emails = gitText('show', '--no-patch', '--format=%ae%n%ce', id).trim().split('\n');
  if (emails.some((email) => email !== commitEmail)) report(place, 'author or committer email is not the public one');
  checkText(place, gitText('show', '-m', '--no-ext-diff', '--no-textconv', '--format=%an%n%ae%n%cn%n%ce%n%B', id));
}
checkText('tags', gitText('for-each-ref', '--format=%(taggername)%0a%(taggeremail)%0a%(contents)', 'refs/tags'));

console.log(`Checked ${built.length} built files, ${blobs.size} file versions and ${commits.length} commits.`);
if (notRead.length) console.log(`Font files, content not read:\n  ${notRead.join('\n  ')}`);
if (findings.length) {
  console.error(`Private data found:\n  ${findings.join('\n  ')}`);
  process.exit(1);
}
console.log('No private data found.');
