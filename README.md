# Rupsha Mukherjee — Fashion Design Portfolio

A responsive, static portfolio with four project galleries. The site uses HTML, CSS and JavaScript and needs no build step.

## Preview locally

From this folder, run:

```powershell
python -m http.server 8000
```

Open http://localhost:8000 in your browser.

## Publish on GitHub Pages

1. Create a GitHub repository and upload the contents of this folder to its root.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, then select the branch containing the files and **/ (root)**.
4. Save and open the URL shown by GitHub after deployment.

All links and image paths are relative, so the site also works under a repository subdirectory.

## Edit the portfolio

- Edit the home page in `index.html`.
- Edit project titles, descriptions, gallery order and captions in `projects.js`.
- Project images are in `assets/victorian`, `assets/menswear`, `assets/siren` and `assets/moonstitched`. Each numbered WebP corresponds to a number in the project image list.
- Edit colors, typography and layout in `styles.css`.
- The homepage portraits and cover images are separate files in `assets`.
