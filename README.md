# Red.dev

Personal portfolio built with Vue 3, Vite, and original Canvas pixel art. The landscape follows the selected theme and respects reduced-motion preferences.

## Local development

Use Node.js 24 and npm. Run the following in the project directory.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Use `npm run build` and then `npm run preview` to check the production bundle. The site uses relative asset paths for compatibility with GitHub Pages project URLs.

## Publish to GitHub Pages

1. Create an empty GitHub repository. Leave the README, license and .gitignore options unchecked.
2. Replace YOUR-USERNAME and YOUR-REPO below with the repository owner and name.

```sh
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git push -u origin main
```

3. In **Settings → Pages**, choose **GitHub Actions** as the build and deployment source.
4. In **Actions → Deploy portfolio to GitHub Pages**, select **Run workflow** on main if the first push ran before Pages was enabled. The deployment job shows the live URL. Future pushes to main rebuild and deploy automatically.

## Editing

- Update the introduction, experience, email and phone in `src/App.vue`. Both contact details are public on the site.
- Edit project descriptions in `src/projects.js`. The SVG previews in `src/assets` are illustrative mockups.
- Landscape drawing and animation are in `src/scene.js` and `src/Landscape.vue`. Project covers are drawn in `src/ProjectArt.vue`.
- Space Grotesk and Pixelify Sans are bundled locally. Their licenses are in `public`.
