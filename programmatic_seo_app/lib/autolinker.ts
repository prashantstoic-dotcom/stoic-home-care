const LIST_ICON_SVG =
  '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="toc-icon" aria-hidden="true"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>';

const CHEVRON_ICON_SVG =
  '<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="toc-icon" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>';

const SUBITEM_ICON_SVG =
  '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="toc-icon" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/></svg>';

export class AutoLinker {
  static linkify(html: string, dictionary: Record<string, string>): string {
    if (!html || !dictionary) return html;

    let linkedHtml = html;
    const replacementsMade = new Set<string>();

    const sortedKeywords = Object.keys(dictionary).sort((a, b) => b.length - a.length);

    for (const keyword of sortedKeywords) {
      if (replacementsMade.has(keyword)) continue;

      const url = dictionary[keyword];
      const escapedKeyword = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(`\\b(${escapedKeyword})\\b(?![^<]*>|[^<>]*<\\/a>|[^<>]*<\\/h[1-6]>)`, 'i');

      if (regex.test(linkedHtml)) {
        linkedHtml = linkedHtml.replace(regex, `<a href="${url}" class="wiki-link">$1</a>`);
        replacementsMade.add(keyword);
      }
    }

    return linkedHtml;
  }

  static generateTOC(html: string) {
    let tocItems = '';
    let hasHeadings = false;
    const usedSlugs = new Map<string, number>();

    const processedHtml = html.replace(/<h([23])([^>]*)>(.*?)<\/h\1>/gi, (match, level, attrs, text) => {
      hasHeadings = true;
      const strippedText = text.replace(/<[^>]*>/g, '').trim();
      const baseSlug = strippedText.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || 'section';
      const seenCount = usedSlugs.get(baseSlug) || 0;
      usedSlugs.set(baseSlug, seenCount + 1);
      const slug = seenCount === 0 ? baseSlug : `${baseSlug}-${seenCount + 1}`;

      const cleanAttrs = attrs.replace(/\sid=["'][^"']*["']/i, '');
      const newHeading = `<h${level}${cleanAttrs} id="${slug}">${text}</h${level}>`;

      const itemClass = level === '3' ? 'toc-item toc-subitem' : 'toc-item';
      const icon = level === '2' ? CHEVRON_ICON_SVG : SUBITEM_ICON_SVG;

      tocItems += `<li class="${itemClass}"><a href="#${slug}" class="toc-link">${icon}<span>${strippedText}</span></a></li>`;

      return newHeading;
    });

    if (!hasHeadings) {
      return processedHtml;
    }

    const tocHtml = `<nav class="toc-box" aria-label="On This Page"><h4 class="toc-title">${LIST_ICON_SVG}<span>On This Page</span></h4><ul class="toc-list">${tocItems}</ul></nav>`;
    return tocHtml + processedHtml;
  }

  static optimizeImages(html: string, altSuffix: string) {
    let processed = html.replace(/<img\s+(?!.*?alt=)([^>]+)>/gi, `<img alt="${altSuffix}" $1>`);
    processed = processed.replace(/alt=["'](.*?)["']/gi, `alt="$1 - ${altSuffix}"`);
    processed = processed.replace(/<img /gi, '<img loading="lazy" ');
    return processed;
  }
}
