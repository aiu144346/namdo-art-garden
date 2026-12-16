import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const PARSED_JSON = 'C:/Users/Cloud/.gemini/antigravity/brain/2e8676c5-1232-4ebc-ae37-168751b5f01a/scratch/haenam_12_parsed.json';
const PUBLIC_IMAGES_DIR = path.resolve('public/images');

const COLOR_MAP = {
  amber: {
    badgeBg: 'bg-amber-500/10 text-amber-800',
    accentText: 'text-amber-700',
    boxBg: 'bg-[#fdfaf5] border-amber-100',
    infoBoxBg: 'bg-gradient-to-br from-amber-50/90 to-orange-50/40 border-amber-200/80',
    infoTitleText: 'text-amber-950',
    numBg: 'bg-amber-700',
    tagHover: 'hover:bg-amber-50 hover:text-amber-700'
  },
  emerald: {
    badgeBg: 'bg-emerald-500/10 text-emerald-800',
    accentText: 'text-emerald-700',
    boxBg: 'bg-[#f4faf6] border-emerald-100',
    infoBoxBg: 'bg-gradient-to-br from-emerald-50/90 to-teal-50/40 border-emerald-200/80',
    infoTitleText: 'text-emerald-950',
    numBg: 'bg-emerald-700',
    tagHover: 'hover:bg-emerald-50 hover:text-emerald-700'
  },
  teal: {
    badgeBg: 'bg-teal-500/10 text-teal-800',
    accentText: 'text-teal-700',
    boxBg: 'bg-[#f3faf9] border-teal-100',
    infoBoxBg: 'bg-gradient-to-br from-teal-50/90 to-cyan-50/40 border-teal-200/80',
    infoTitleText: 'text-teal-950',
    numBg: 'bg-teal-700',
    tagHover: 'hover:bg-teal-50 hover:text-teal-700'
  },
  sky: {
    badgeBg: 'bg-sky-500/10 text-sky-800',
    accentText: 'text-sky-700',
    boxBg: 'bg-[#f3f9fc] border-sky-100',
    infoBoxBg: 'bg-gradient-to-br from-sky-50/90 to-blue-50/40 border-sky-200/80',
    infoTitleText: 'text-sky-950',
    numBg: 'bg-sky-700',
    tagHover: 'hover:bg-sky-50 hover:text-sky-700'
  }
};

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escapeTemplate(str = '') {
  return String(str)
    .replace(/\\/g, '\\\\')
    .replace(/`/g, '\\`')
    .replace(/\$\{/g, '\\${');
}

function splitHeroTitle(title = '') {
  const clean = title.trim();
  const delimiters = ['! ', ', ', ' — ', ': '];
  for (const d of delimiters) {
    const idx = clean.indexOf(d);
    if (idx >= 6 && clean.length - (idx + d.length) >= 6) {
      const keep = d === '! ' ? '!' : '';
      return {
        top: clean.slice(0, idx + keep.length).trim(),
        main: clean.slice(idx + d.length).trim()
      };
    }
  }
  const quoteMatch = clean.match(/^(“[^”]+”)\s+(.+)$/);
  if (quoteMatch) {
    return { top: quoteMatch[1], main: quoteMatch[2] };
  }
  return { top: '전남 해남 서포터즈 생생 탐방기', main: clean };
}

function buildMagazinePost(article) {
  const c = COLOR_MAP[article.accent] || COLOR_MAP.emerald;
  const imgUrl = (num) => `/images/${article.slug}/${article.slug}-${String(num).padStart(2, '0')}.webp`;
  const imgByNum = new Map(article.images.map(img => [img.num, img]));

  const lines = article.lines || [];
  const title = (article.title || lines[0] || '').trim();
  const tokens = [];
  const hashtags = [];

  let i = 1;
  while (i < lines.length) {
    const cur = (lines[i] || '').trim();
    if (!cur) {
      i++;
      continue;
    }

    // Hashtags line
    if (cur.startsWith('#')) {
      const tags = cur.match(/#[^\s#]+/g);
      if (tags) hashtags.push(...tags);
      i++;
      continue;
    }

    // Photo number marker (1..20)
    if (/^\d{1,2}$/.test(cur)) {
      const num = parseInt(cur, 10);
      let caption = '';
      if (i + 1 < lines.length) {
        const next = (lines[i + 1] || '').trim();
        const capMatch = next.match(/^▲\s*사진설명\s*[:：]?\s*(.*)$/);
        if (capMatch) {
          caption = capMatch[1].trim();
          i++;
        }
      }
      if (!caption && imgByNum.has(num)) {
        caption = imgByNum.get(num).desc;
      }

      const photoItem = { num, caption: caption || `${title} 현장 사진 ${num}` };
      if (tokens.length > 0 && tokens[tokens.length - 1].type === 'images') {
        tokens[tokens.length - 1].items.push(photoItem);
      } else {
        tokens.push({ type: 'images', items: [photoItem] });
      }
      i++;
      continue;
    }

    // Standalone caption line just in case
    if (/^▲\s*사진설명/.test(cur)) {
      i++;
      continue;
    }

    // Regular text paragraph — preserve 100% of original text
    tokens.push({ type: 'text', text: cur });
    i++;
  }

  // Extract description from first few body paragraphs (excluding simple greeting "안녕하세요")
  const descCandidates = tokens
    .filter(t => t.type === 'text' && !/^안녕하세요[.!]?$/.test(t.text.trim()))
    .slice(0, 3)
    .map(t => t.text.trim());
  let description = descCandidates.join(' ');
  if (description.length > 160) {
    description = description.slice(0, 157).trim() + '...';
  }
  const subtitle = descCandidates[0] || description;

  // Render body HTML
  let bodyHtml = '';
  let introRendered = false;

  for (let idx = 0; idx < tokens.length; idx++) {
    const tk = tokens[idx];
    if (tk.type === 'text') {
      // Group consecutive opening paragraphs into an editorial intro card once
      if (!introRendered) {
        const introParas = [tk.text];
        while (idx + 1 < tokens.length && tokens[idx + 1].type === 'text' && introParas.length < 4) {
          idx++;
          introParas.push(tokens[idx].text);
        }
        const introHtml = introParas
          .map(p => `<p class="text-base md:text-lg font-medium text-neutral-800 leading-relaxed">${escapeHtml(p)}</p>`)
          .join('\n          ');
        bodyHtml += `
        <div class="${c.boxBg} p-6 md:p-8 rounded-3xl border shadow-sm space-y-3">
          ${introHtml}
        </div>`;
        introRendered = true;
      } else {
        bodyHtml += `
        <p class="text-neutral-700 text-base md:text-lg leading-relaxed">${escapeHtml(tk.text)}</p>`;
      }
    } else if (tk.type === 'images') {
      const items = tk.items;
      if (items.length === 1) {
        const it = items[0];
        bodyHtml += `
        <figure class="space-y-2.5 my-6">
          <div class="rounded-3xl overflow-hidden shadow-lg border border-neutral-100">
            <img src="${imgUrl(it.num)}" alt="${escapeHtml(it.caption)}" class="w-full max-h-[600px] object-cover" loading="lazy" />
          </div>
          <figcaption class="text-center text-xs md:text-sm text-neutral-500 font-medium">▲ ${escapeHtml(it.caption)}</figcaption>
        </figure>`;
      } else {
        let k = 0;
        if (items.length % 2 === 1) {
          const it = items[0];
          bodyHtml += `
        <figure class="space-y-2.5 my-6">
          <div class="rounded-3xl overflow-hidden shadow-lg border border-neutral-100">
            <img src="${imgUrl(it.num)}" alt="${escapeHtml(it.caption)}" class="w-full max-h-[600px] object-cover" loading="lazy" />
          </div>
          <figcaption class="text-center text-xs md:text-sm text-neutral-500 font-medium">▲ ${escapeHtml(it.caption)}</figcaption>
        </figure>`;
          k = 1;
        }
        if (k < items.length) {
          bodyHtml += `\n        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">`;
          for (; k < items.length; k++) {
            const it = items[k];
            bodyHtml += `
          <figure class="space-y-2">
            <div class="rounded-2xl overflow-hidden shadow-md border border-neutral-100">
              <img src="${imgUrl(it.num)}" alt="${escapeHtml(it.caption)}" class="w-full h-72 md:h-80 object-cover" loading="lazy" />
            </div>
            <figcaption class="text-center text-xs text-neutral-500 font-medium">▲ ${escapeHtml(it.caption)}</figcaption>
          </figure>`;
          }
          bodyHtml += `\n        </div>`;
        }
      }
    }
  }

  const uniqueTags = [...new Set(hashtags)];
  const hashtagsHtml = uniqueTags
    .map(tag => `<span class="bg-surface px-3.5 py-1.5 rounded-full border border-neutral-100 ${c.tagHover} transition-colors">${escapeHtml(tag)}</span>`)
    .join('\n            ');
  const keywordsStr = uniqueTags.map(t => t.replace(/^#/, '')).join(', ');

  const { top, main } = splitHeroTitle(title);

  const fullContent = `
      <div class="max-w-4xl mx-auto space-y-8 text-neutral-800 leading-relaxed font-sans mt-4 px-2 md:px-0">
        <!-- Hero Banner -->
        <div class="space-y-4">
          <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full ${c.badgeBg} text-xs font-bold uppercase tracking-wider">
            ${escapeHtml(article.badge)}
          </div>
          <h1 class="text-3xl md:text-5xl font-serif font-bold text-neutral-900 leading-tight">
            ${escapeHtml(top)}<br/>
            <span class="${c.accentText} font-sans block mt-1">${escapeHtml(main)}</span>
          </h1>
          <p class="text-base md:text-lg text-neutral-600 font-light leading-relaxed">
            ${escapeHtml(subtitle)}
          </p>
        </div>

        ${bodyHtml}

        <!-- 해시태그 -->
        <div class="pt-8 border-t border-neutral-200">
          <div class="flex flex-wrap gap-2 text-xs font-medium text-neutral-600">
            ${hashtagsHtml}
          </div>
        </div>
      </div>
    `;

  return {
    id: article.id,
    regionId: 'haenam',
    title,
    description,
    keywords: keywordsStr,
    date: '2026. 11. 24',
    author: '남도예술정원 공식 서포터즈',
    readTime: '5분',
    image: imgUrl(1),
    content: fullContent
  };
}

async function optimizeImages(articles) {
  let grandOrig = 0;
  let grandOpt = 0;
  let grandCount = 0;

  for (const art of articles) {
    const pubDir = path.join(PUBLIC_IMAGES_DIR, art.slug);
    const localWebDir = path.join(art.dir, 'web');
    fs.mkdirSync(pubDir, { recursive: true });
    fs.mkdirSync(localWebDir, { recursive: true });

    let artOrig = 0;
    let artOpt = 0;

    // Process in chunks of 5 for speed + memory safety
    const imgs = [...art.images].sort((a, b) => a.num - b.num);
    for (let i = 0; i < imgs.length; i += 5) {
      const chunk = imgs.slice(i, i + 5);
      await Promise.all(
        chunk.map(async (img) => {
          const numStr = String(img.num).padStart(2, '0');
          const fileName = `${art.slug}-${numStr}.webp`;
          const pubPath = path.join(pubDir, fileName);
          const localPath = path.join(localWebDir, fileName);

          const buf = await sharp(img.fullPath)
            .rotate()
            .resize({ width: 1400, height: 1400, fit: 'inside', withoutEnlargement: true })
            .webp({ quality: 82, effort: 4 })
            .toBuffer();

          fs.writeFileSync(pubPath, buf);
          fs.writeFileSync(localPath, buf);

          artOrig += img.size;
          artOpt += buf.length;
          grandOrig += img.size;
          grandOpt += buf.length;
          grandCount++;
        })
      );
    }
    console.log(
      `✓ [${art.slug}] ${imgs.length}장 변환: ${(artOrig / 1048576).toFixed(1)}MB ➔ ${(artOpt / 1048576).toFixed(2)}MB`
    );
  }

  console.log(`\n=== 이미지 최적화 완료 ===`);
  console.log(`총 ${grandCount}장 | 원본 ${(grandOrig / 1048576).toFixed(1)}MB ➔ 최적화 ${(grandOpt / 1048576).toFixed(2)}MB (${((1 - grandOpt / grandOrig) * 100).toFixed(1)}% 절감)`);
}

function integratePosts(articles) {
  const generatedPosts = [];
  const generatedRegions = [];

  for (const art of articles) {
    const post = buildMagazinePost(art);
    generatedPosts.push(post);
    generatedRegions.push({
      id: post.id,
      regionId: 'haenam',
      title: post.title,
      summary: post.description,
      image: post.image,
      date: '2026-11-24',
      author: '남도예술정원 서포터즈'
    });
  }

  // 1. Update src/data/postsHaenam.js (newest first: h40..h29 or h29..h40)
  const postsHaenamPath = path.resolve('src/data/postsHaenam.js');
  let postsHaenamContent = fs.readFileSync(postsHaenamPath, 'utf-8');
  let newEntriesCode = '';

  for (const post of [...generatedPosts].reverse()) {
    if (postsHaenamContent.includes(`"${post.id}":`)) continue;
    newEntriesCode += `  ${JSON.stringify(post.id)}: {\n`;
    newEntriesCode += `    "id": ${JSON.stringify(post.id)},\n`;
    newEntriesCode += `    "regionId": ${JSON.stringify(post.regionId)},\n`;
    newEntriesCode += `    "title": ${JSON.stringify(post.title)},\n`;
    newEntriesCode += `    "description": ${JSON.stringify(post.description)},\n`;
    newEntriesCode += `    "keywords": ${JSON.stringify(post.keywords)},\n`;
    newEntriesCode += `    "date": ${JSON.stringify(post.date)},\n`;
    newEntriesCode += `    "author": ${JSON.stringify(post.author)},\n`;
    newEntriesCode += `    "readTime": ${JSON.stringify(post.readTime)},\n`;
    newEntriesCode += `    "image": ${JSON.stringify(post.image)},\n`;
    newEntriesCode += `    "content": \`${escapeTemplate(post.content)}\`\n`;
    newEntriesCode += `  },\n`;
  }

  if (newEntriesCode) {
    postsHaenamContent = postsHaenamContent.replace(
      /export const postsHaenam = \{\r?\n/,
      `export const postsHaenam = {\n${newEntriesCode}`
    );
    fs.writeFileSync(postsHaenamPath, postsHaenamContent, 'utf-8');
    console.log('✓ Updated src/data/postsHaenam.js (h29~h40)');
  } else {
    console.log('ℹ src/data/postsHaenam.js already contains h29~h40');
  }

  // 2. Update src/data/regions.json
  const regionsPath = path.resolve('src/data/regions.json');
  const regionsArr = JSON.parse(fs.readFileSync(regionsPath, 'utf-8'));
  const existingIds = new Set(regionsArr.map(r => r.id));
  const toAdd = generatedRegions.filter(r => !existingIds.has(r.id));
  if (toAdd.length > 0) {
    fs.writeFileSync(regionsPath, JSON.stringify([...toAdd, ...regionsArr], null, 2), 'utf-8');
    console.log(`✓ Updated src/data/regions.json (+${toAdd.length} items)`);
  } else {
    console.log('ℹ src/data/regions.json already contains all 12 items');
  }

  // 3. Update src/pages/PostsArchive/index.jsx featured list
  const archivePath = path.resolve('src/pages/PostsArchive/index.jsx');
  let archiveContent = fs.readFileSync(archivePath, 'utf-8');
  const newFeaturedLines = articles
    .filter(a => !archiveContent.includes(`'${a.id}'`))
    .map(a => `        '${a.id}',`)
    .join('\n');
  if (newFeaturedLines) {
    archiveContent = archiveContent.replace(
      /const isFeatured = \[\r?\n/,
      `const isFeatured = [\n${newFeaturedLines}\n`
    );
    fs.writeFileSync(archivePath, archiveContent, 'utf-8');
    console.log('✓ Updated src/pages/PostsArchive/index.jsx featured list');
  }
}

async function main() {
  const mode = process.argv[2] || 'all';
  const articles = JSON.parse(fs.readFileSync(PARSED_JSON, 'utf-8'));
  console.log(`Loaded ${articles.length} parsed Haenam articles.`);

  if (mode === 'all' || mode === 'images') {
    await optimizeImages(articles);
  }
  if (mode === 'all' || mode === 'integrate') {
    integratePosts(articles);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
