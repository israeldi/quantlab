---
layout: null
---
const searchInput = document.getElementById('search');
const searchResults = document.getElementById('results');

const index = lunr(function () {
  this.ref('id');
  this.field('title', { boost: 5 });
  this.field('excerpt');
  this.field('categories');
  this.field('tags');

  store.forEach((record, id) => this.add({ ...record, id }));
});

function createSearchResult(record) {
  const result = document.createElement('article');
  result.className = 'archive__item';

  const title = document.createElement('h2');
  title.className = 'archive__item-title';
  const link = document.createElement('a');
  link.href = record.url;
  link.textContent = record.title;
  title.append(link);

  const excerpt = document.createElement('p');
  excerpt.className = 'archive__item-excerpt';
  const words = record.excerpt.split(/\s+/);
  excerpt.textContent = words.slice(0, 24).join(' ') + (words.length > 24 ? '…' : '');

  result.append(title, excerpt);
  return result;
}

searchInput.addEventListener('input', () => {
  const terms = lunr.tokenizer(searchInput.value).map(token => token.toString()).filter(Boolean);
  searchResults.replaceChildren();
  if (!terms.length) {
    return;
  }

  const matches = index.query(query => {
    for (const term of terms) {
      query.term(term, { boost: 4 });
      query.term(term, { usePipeline: false, wildcard: lunr.Query.wildcard.TRAILING });
    }
  });
  const count = document.createElement('p');
  count.className = 'results__found';
  count.textContent = matches.length === 1 ? '1 result' : matches.length + ' results';
  searchResults.append(count, ...matches.map(match => createSearchResult(store[match.ref])));
});
