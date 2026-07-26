# Field Notes

A tiny hand-built blog. Plain HTML/CSS/JS — no framework, no build step. Ready for GitHub Pages.

## Structure

```
index.html        Homepage: hero (latest post) + post list
about.html        About page
posts/            One HTML file per post
css/style.css     All styles
js/main.js        Reading progress bar
```

## Writing a new post

1. Copy an existing file in `posts/` and rename it, e.g. `posts/my-new-post.html`.
2. Edit the title, date, and body.
3. Add an entry to the top of the list in `index.html` (and update the hero if you want to feature it).
4. Commit and push — GitHub Pages redeploys automatically.

## Publishing on GitHub Pages

1. Create an empty repository on GitHub (no README, since this one exists).
2. From this folder:

   ```bash
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
   git branch -M main
   git push -u origin main
   ```

3. On GitHub: **Settings → Pages → Source: Deploy from a branch → Branch: main / (root) → Save**.
4. Your site goes live at `https://YOUR-USERNAME.github.io/YOUR-REPO/` within a minute or two.

Tip: name the repo `YOUR-USERNAME.github.io` and the site lives at that root URL directly.
