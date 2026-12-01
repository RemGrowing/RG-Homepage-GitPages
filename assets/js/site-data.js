/* Static replacement for the PHP JSON templates and image.php endpoint. */
(() => {
  'use strict';

  const readJson = async (path) => {
    const response = await fetch(path);
    if (!response.ok) throw new Error(`Could not load ${path} (${response.status})`);
    return response.json();
  };

  const safeUrl = (value) => {
    const url = String(value || '').trim();
    if (!url) return '';
    if (/^https?:\/\//i.test(url) || url.startsWith('#')) return url;
    if (/^[a-z][a-z0-9+.-]*:/i.test(url) || url.startsWith('/') || url.split('/').includes('..')) return '';
    return url;
  };

  const createCard = (entry) => {
    const wrapper = document.createElement('div');
    wrapper.className = 'atropos work-atropos';
    wrapper.dataset.workAtropos = '';
    const link = safeUrl(entry.url);
    const scale = document.createElement('div');
    scale.className = 'atropos-scale';
    const rotate = document.createElement('div');
    rotate.className = 'atropos-rotate';
    const inner = document.createElement('div');
    inner.className = 'atropos-inner';
    const card = document.createElement('article');
    card.className = 'work-card';
    const imageBox = document.createElement('div');
    imageBox.className = 'work-image';
    imageBox.dataset.atroposOffset = '3';
    const imageName = String(entry.image || '').split(/[\\/]/).pop();
    if (imageName && /^[\w.-]+\.(?:jpe?g|png|gif|webp|avif)$/i.test(imageName)) {
      const image = document.createElement('img');
      image.src = `assets/images/${encodeURIComponent(imageName)}`;
      image.alt = String(entry.title || '');
      image.loading = 'lazy';
      imageBox.append(image);
    }
    card.append(imageBox);
    const content = document.createElement('div');
    content.className = 'work-content';
    const title = document.createElement('h3');
    title.textContent = entry.title || 'Untitled';
    const description = document.createElement('p');
    description.textContent = entry.description || '';
    content.append(title, description);
    if (Array.isArray(entry.tags) && entry.tags.length) {
      const tags = document.createElement('div');
      tags.className = 'work-tags';
      entry.tags.forEach((value) => {
        const tag = document.createElement('span');
        tag.textContent = String(value);
        tags.append(tag);
      });
      content.append(tags);
    }
    card.append(content);
    inner.append(card);
    rotate.append(inner);
    scale.append(rotate);
    wrapper.append(scale);
    if (!link) return wrapper;
    const anchor = document.createElement('a');
    anchor.className = 'work-card-link';
    anchor.href = link;
    if (/^https?:\/\//i.test(link)) {
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
    }
    anchor.append(wrapper);
    return anchor;
  };

  const renderList = (container, records) => {
    if (!container || !Array.isArray(records)) return;
    records.forEach((record) => container.append(createCard(record || {})));
  };

  const initialize = async () => {
    document.querySelectorAll('[data-year]').forEach((node) => { node.textContent = String(new Date().getFullYear()); });
    try {
      const [works, tools] = await Promise.all([readJson('data/works.json'), readJson('data/tools.json')]);
      renderList(document.querySelector('[data-home-works]'), works.slice(0, 3));
      renderList(document.querySelector('[data-home-tools]'), tools.slice(0, 3));
      renderList(document.querySelector('[data-all-works]'), works);
      renderList(document.querySelector('[data-all-tools]'), tools);
      if (window.Atropos && !window.matchMedia('(prefers-reduced-motion: reduce)').matches && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        document.querySelectorAll('[data-work-atropos]').forEach((el) => window.Atropos({ el, activeOffset: 18, shadow: false, highlight: false, rotateXMax: 4, rotateYMax: 4 }));
      }
    } catch (error) {
      document.querySelectorAll('[data-home-works],[data-home-tools],[data-all-works],[data-all-tools]').forEach((node) => {
        const message = document.createElement('p');
        message.className = 'data-error';
        message.textContent = 'コンテンツを読み込めませんでした。サイトをローカルサーバーまたはGitHub Pagesから開いてください。';
        node.append(message);
      });
      console.error(error);
    }
    const gallery = document.querySelector('[data-gallery]');
    if (gallery) {
      try {
        const pictures = await readJson('data/gallery.json');
        const names = Array.isArray(pictures) ? pictures.map((item) => typeof item === 'string' ? item : item?.image || item?.src || item?.path || '').filter((name) => /^[\w.-]+\.(?:jpe?g|png|gif|webp|avif)$/i.test(name)) : [];
        for (let i = names.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [names[i], names[j]] = [names[j], names[i]]; }
        if (names.length) {
          const track = document.createElement('div'); track.className = 'picture-marquee-track';
          [false, true].forEach((hidden) => {
            const group = document.createElement('div'); group.className = 'picture-marquee-group';
            if (hidden) group.setAttribute('aria-hidden', 'true');
            names.forEach((name) => {
              const item = document.createElement('div'); item.className = 'picture-marquee-item';
              const img = document.createElement('img'); img.src = `assets/images/${encodeURIComponent(name)}`; img.alt = hidden ? '' : name.replace(/\.[^.]+$/, ''); img.loading = 'lazy';
              item.append(img); group.append(item);
            });
            track.append(group);
          });
          gallery.append(track);
        } else gallery.remove();
      } catch (error) { gallery.remove(); console.error(error); }
    }
  };
  document.addEventListener('DOMContentLoaded', initialize);
})();
