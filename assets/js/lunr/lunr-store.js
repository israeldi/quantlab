---
layout: null
---
{%- assign pages = site.pages | where_exp: 'page', 'page.title' | where_exp: 'page', 'page.search != false' -%}
{%- assign posts = site.posts | where_exp: 'post', 'post.search != false' -%}
{%- assign documents = pages | concat: posts | uniq: 'url' -%}
var store = [
  {%- for doc in documents -%}
    {%- assign excerpt = doc.content | markdownify | replace: '</p>', ' ' | replace: '</li>', ' ' | strip_html | normalize_whitespace -%}
    {%- if site.search_full_content != true -%}
      {%- assign excerpt = excerpt | truncatewords: 50 -%}
    {%- endif -%}
    {
      "title": {{ doc.title | jsonify }},
      "excerpt": {{ excerpt | jsonify }},
      "categories": {{ doc.categories | jsonify }},
      "tags": {{ doc.tags | jsonify }},
      "url": {{ doc.url | relative_url | jsonify }}
    }{% unless forloop.last %},{% endunless %}
  {%- endfor -%}
];
