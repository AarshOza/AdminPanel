# Admin Panel

The front end of a blog admin area: a dashboard, posts, categories, users, a profile, settings and a login page. I first built it in 2020 while learning HTML and Bootstrap.

**Live:** https://admin-panel-tan.vercel.app

It is a design only. There is no server: the data is sample text, the buttons do not save and the login accepts anything, so do not type a real password.

![Dashboard with the latest posts and counts](docs/index.png)

| Posts | Add Post dialog |
|---|---|
| ![Posts table with search and pages](docs/posts.png) | ![Dialog with title, category, image and a text editor](docs/add-post.png) |

| Edit post | Profile |
|---|---|
| ![Editing a post](docs/details.png) | ![Profile form with an avatar](docs/profile.png) |

| Login | Phone |
|---|---|
| ![Login form](docs/login.png) | <img src="docs/phone.png" alt="Dashboard on a phone screen" width="260"> |

## Run

Needs Node 26 (LTS). With nvm, run `nvm install` in this folder.

```sh
npm install
npm start          # http://localhost:5173
npm run build      # into dist/
npx playwright install chromium
npm test           # every page, in a real browser
```

`SCREENSHOTS=1 npm test` refreshes the pictures in `docs/`.

## Built with

Plain HTML pages, [Bootstrap 5](https://getbootstrap.com), [Font Awesome Free](https://fontawesome.com), [Quill](https://quilljs.com) for the text editor and [Vite](https://vite.dev). Vercel builds it using `vercel.json`.

The header, menu and footer are repeated in each page, so change them in all eight.

## Roadmap

What could come next is in [ROADMAP.md](ROADMAP.md).

## Changes in 2026

Modernized with [Claude Code](https://claude.com/claude-code). The original is in the git history.

- Bootstrap 4 and jQuery moved to Bootstrap 5.
- CKEditor 4, which is no longer supported, replaced by Quill.
- Libraries are installed with npm instead of loaded from other sites.
- Fixed a broken "Posts" link, the missing copyright year, a broken table header, a missing back arrow and unlabelled form fields.
- Added tests and screenshots.

Quill 2.0.3 has a [known issue](https://github.com/advisories/GHSA-v3m3-f69x-jf25) in its HTML export. These pages do not use the export.
