# cohenqu.github.io

Edit publication metadata in `documents/meta/<year>.json`, then regenerate the publications page:

```sh
node scripts/build-publications.js
```

Commit the metadata and generated `content/publication.html` together. Publications are embedded in the HTML so they also display when opening the page directly from disk. JavaScript is used for the expandable abstracts.

Edit blog metadata in `documents/meta/blog_<year>.json`, then regenerate the blog page:

```sh
node scripts/build-blogs.js
```

Commit the metadata and generated `content/blog.html` together. Blog entries are also embedded in the HTML for local viewing.
