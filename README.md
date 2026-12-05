# Personal Blog

My personal website and blog, built with React. It has an About page, a Projects page, a Contact page and a blog ("My thoughts") written in Markdown. The whole site is available in English, Japanese and Chinese.

**Live site:** https://happpystory.github.io/personal-blog/

## Features

- Multilingual (English, Japanese, Chinese) with a language menu in the navbar
- Blog written in Markdown files, with categories, filtering and images
- Projects page driven by a single data file
- Responsive layout, from phones to wide screens
- Automatic deployment to GitHub Pages with GitHub Actions

## Tech stack

- [React](https://react.dev/) and [Vite](https://vite.dev/)
- [React Router](https://reactrouter.com/) for routing
- [react-i18next](https://react.i18next.com/) for translations
- [react-markdown](https://github.com/remarkjs/react-markdown) and [front-matter](https://github.com/jxson/front-matter) for blog posts
- CSS Modules for styling
- GitHub Actions and GitHub Pages for deployment

## Getting started

Requires Node.js 20 or newer.

```bash
# install dependencies
npm install

# start the dev server
npm run dev
```

Then open http://localhost:5173/personal-blog/

Other scripts:

```bash
npm run build     # production build into dist/
npm run preview   # preview the production build locally
npm run lint      # check the code with ESLint
```

## Project structure

```
.
├── .github/workflows/deploy.yml   # build and deploy to GitHub Pages
├── public/
│   └── posts/<slug>/              # images used inside blog posts
└── src/
    ├── assets/images/             # flags and other images
    ├── components/                # Navbar, LanguageSwitcher, PageTitle
    ├── data/projects.js           # the projects shown on the Projects page
    ├── layouts/MainLayout.jsx     # navbar + page title + page content
    ├── pages/                     # About, Projects, Thoughts, Contact
    ├── posts/<slug>/              # blog posts: en.md, jp.md, zh.md
    ├── utils/                     # post loading and date formatting
    ├── i18n.js                    # all translations
    ├── App.jsx                    # routes
    └── main.jsx
```

## Adding a blog post

1. Create a folder named after the post URL, for example `src/posts/my-trip-to-vienna/`.
2. Add one Markdown file per language: `en.md`, `jp.md`, `zh.md`. If a language is missing, the English version is shown.
3. Start each file with an info block:

   ```md
   ---
   title: My trip to Vienna
   date: 2026-12-05
   category: travel
   excerpt: One or two sentences shown on the list page.
   ---

   The post text starts here...
   ```

   The category must be one of `work`, `it`, `news` or `travel`.

4. Put images in `public/posts/my-trip-to-vienna/` and use them with `![description](photo.jpg)`. To set a size, add it to the description: `![description|300](photo.jpg)` or `![description|300x200](photo.jpg)`.
5. Commit and push to `main`. The site is rebuilt and deployed automatically.

To add a new category, add it to `categories` in `src/utils/posts.js` and add its label for every language in `src/i18n.js`.

## Adding a language

1. Add a flag image to `src/assets/images/`.
2. Add one line to the `languages` list in `src/components/LanguageSwitcher/LanguageSwitcher.jsx`.
3. Add a new block with the translations in `src/i18n.js`. Missing keys fall back to English.
4. Optionally add the language to the `locales` list in `src/utils/formatDate.js` and to the texts in `src/data/projects.js`.

## Deployment

Every push to `main` runs the workflow in `.github/workflows/deploy.yml`, which builds the site and publishes the `dist` folder to GitHub Pages.

The site lives in a subfolder (`/personal-blog/`), so the same name is set in two places and must match the repository name:

- `base` in `vite.config.js`
- `basename` on `BrowserRouter` in `src/App.jsx`

To make direct links to pages work (for example `/personal-blog/about`), the build copies `index.html` to `404.html`, so GitHub Pages serves the app for unknown paths and React Router takes over.

## Author

Tihomir Yanchev (Tisho), frontend developer based in Klagenfurt, Austria.
