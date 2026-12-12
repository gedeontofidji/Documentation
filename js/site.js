/* Documentation site: menus, search, code copy buttons, page sections, reading list filter. */
(function () {
  'use strict';

  /* ---------- Top menu dropdowns (hover on desktop, click/tap everywhere) ---------- */
  var menuItems = Array.prototype.slice.call(document.querySelectorAll('.menu-item'));

  function closeMenus(except) {
    menuItems.forEach(function (item) {
      if (item === except) return;
      item.classList.remove('is-open');
      var button = item.querySelector('.menu-button');
      if (button) button.setAttribute('aria-expanded', 'false');
    });
  }

  menuItems.forEach(function (item) {
    var button = item.querySelector('.menu-button');
    if (!button) return;
    button.addEventListener('click', function (event) {
      event.stopPropagation();
      var open = !item.classList.contains('is-open');
      closeMenus(item);
      item.classList.toggle('is-open', open);
      button.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });

  document.addEventListener('click', function (event) {
    if (!event.target.closest('.menu-item')) closeMenus();
  });

  /* ---------- Page sections in the left column ---------- */
  var sectionsHolder = document.querySelector('[data-page-sections]');
  if (sectionsHolder) {
    var headings = document.querySelectorAll('.content > h2[id]');
    Array.prototype.forEach.call(headings, function (heading) {
      var link = document.createElement('a');
      link.href = '#' + heading.id;
      link.textContent = heading.textContent;
      sectionsHolder.appendChild(link);
    });
    if (!headings.length) sectionsHolder.remove();
  }

  /* ---------- Code blocks: language label and Copy button ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('.content pre'), function (pre) {
    var block = pre.closest('.highlighter-rouge');
    if (!block) {
      block = document.createElement('div');
      pre.parentNode.insertBefore(block, pre);
      block.appendChild(pre);
    }
    block.classList.add('code-block');

    var match = (block.className || '').match(/language-([\w-]+)/);
    var lang = match && ['plaintext', 'text'].indexOf(match[1]) === -1 ? match[1] : '';

    var bar = document.createElement('div');
    bar.className = 'code-bar';
    var label = document.createElement('span');
    label.className = 'code-lang';
    label.textContent = lang;
    var copy = document.createElement('button');
    copy.type = 'button';
    copy.className = 'code-copy';
    copy.textContent = 'Copy';
    copy.addEventListener('click', function () {
      var text = pre.innerText.replace(/\n$/, '');
      var done = function () {
        copy.textContent = 'Copied';
        setTimeout(function () { copy.textContent = 'Copy'; }, 1500);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done);
      } else {
        var area = document.createElement('textarea');
        area.value = text;
        document.body.appendChild(area);
        area.select();
        document.execCommand('copy');
        area.remove();
        done();
      }
    });
    bar.appendChild(label);
    bar.appendChild(copy);
    block.insertBefore(bar, block.firstChild);
  });

  /* ---------- Search (pages and reading list) ---------- */
  var searchUrl = document.documentElement.getAttribute('data-search-url');
  var searchIndex = null;
  var searchLoading = null;

  function loadIndex() {
    if (searchIndex) return Promise.resolve(searchIndex);
    if (!searchLoading) {
      searchLoading = fetch(searchUrl)
        .then(function (response) { return response.json(); })
        .then(function (data) {
          searchIndex = data.map(function (doc) {
            doc.haystack = (doc.title + ' ' + doc.content).toLowerCase();
            return doc;
          });
          return searchIndex;
        });
    }
    return searchLoading;
  }

  function escapeHtml(text) {
    return String(text).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function highlight(text, terms) {
    var html = escapeHtml(text);
    terms.forEach(function (term) {
      var safe = escapeHtml(term).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      html = html.replace(new RegExp('(' + safe + ')', 'gi'), '<mark>$1</mark>');
    });
    return html;
  }

  function snippet(content, term) {
    var lower = content.toLowerCase();
    var at = lower.indexOf(term);
    if (at < 0) return content.slice(0, 160);
    var start = Math.max(0, at - 60);
    var end = Math.min(content.length, at + 140);
    return (start > 0 ? '…' : '') + content.slice(start, end) + (end < content.length ? '…' : '');
  }

  function search(query) {
    var terms = query.toLowerCase().split(/\s+/).filter(function (t) { return t.length > 1; });
    if (!terms.length) return [];
    return searchIndex
      .filter(function (doc) { return terms.every(function (t) { return doc.haystack.indexOf(t) !== -1; }); })
      .map(function (doc) {
        var title = doc.title.toLowerCase();
        var score = terms.reduce(function (sum, t) {
          return sum + (title.indexOf(t) !== -1 ? 10 : 0) + doc.haystack.split(t).length - 1;
        }, 0);
        return { doc: doc, score: score };
      })
      .sort(function (a, b) { return b.score - a.score; })
      .slice(0, 12)
      .map(function (r) { return { doc: r.doc, terms: terms }; });
  }

  function renderResults(container, query) {
    if (!query.trim()) { container.innerHTML = ''; return; }
    loadIndex().then(function () {
      var results = search(query);
      if (!results.length) {
        container.innerHTML = '<div class="search-empty">No results for “' + escapeHtml(query) + '”.</div>';
        return;
      }
      container.innerHTML = results.map(function (r) {
        var external = r.doc.kind === 'Reading list' ? ' target="_blank" rel="noopener noreferrer"' : '';
        return '<a class="search-result" href="' + escapeHtml(r.doc.url) + '"' + external + '>' +
          '<span class="search-result__title">' + highlight(r.doc.title, r.terms) +
          '<span class="search-result__kind">' + escapeHtml(r.doc.kind) + '</span></span>' +
          '<span class="search-result__snippet">' + highlight(snippet(r.doc.content, r.terms[0]), r.terms) + '</span></a>';
      }).join('');
    }).catch(function () {
      container.innerHTML = '<div class="search-empty">Search is not available right now.</div>';
    });
  }

  Array.prototype.forEach.call(document.querySelectorAll('[data-search-input]'), function (input) {
    var container = document.getElementById(input.getAttribute('data-search-input'));
    var timer = null;
    input.addEventListener('focus', loadIndex);
    input.addEventListener('input', function () {
      clearTimeout(timer);
      timer = setTimeout(function () { renderResults(container, input.value); }, 120);
    });
    input.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') {
        var first = container.querySelector('.search-result');
        if (first) first.click();
      }
    });
  });

  var overlay = document.querySelector('[data-search-overlay]');
  var overlayInput = overlay && overlay.querySelector('[data-search-input]');

  function openSearch() {
    if (!overlay) return;
    overlay.hidden = false;
    overlayInput.focus();
    overlayInput.select();
  }
  function closeSearch() {
    if (!overlay || overlay.hidden) return;
    overlay.hidden = true;
  }

  Array.prototype.forEach.call(document.querySelectorAll('[data-search-open]'), function (button) {
    button.addEventListener('click', openSearch);
  });
  if (overlay) {
    overlay.addEventListener('click', function (event) {
      if (event.target === overlay || event.target.closest('[data-search-close]')) closeSearch();
    });
  }

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') { closeMenus(); closeSearch(); }
    var typing = /input|textarea|select/i.test(document.activeElement.tagName);
    if (event.key === '/' && !typing) { event.preventDefault(); openSearch(); }
  });

  /* ---------- Reading list: filter by topic ---------- */
  var filterButtons = document.querySelectorAll('[data-topic-filter]');
  Array.prototype.forEach.call(filterButtons, function (button) {
    button.addEventListener('click', function () {
      var topic = button.getAttribute('data-topic-filter');
      Array.prototype.forEach.call(filterButtons, function (b) {
        var active = b === button;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      Array.prototype.forEach.call(document.querySelectorAll('[data-topic]'), function (group) {
        group.hidden = topic !== 'all' && group.getAttribute('data-topic') !== topic;
      });
    });
  });
})();
