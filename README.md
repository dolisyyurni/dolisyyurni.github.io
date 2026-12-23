# Dolisy Yurni — Personal Portfolio

Personal portfolio website built with React and Vite in a warm light editorial design.

## Project Structure

```text
public/
  img/leadership/        # Drop leadership role photos here (e.g. role-1.jpg)
src/
  assets/
    images/              # Profile photo & certification image
    posters/             # Poster design archive images
  components/            # UI sections & reusable components
  data/
    leadershipRoles.js   # Editable data for the horizontal leadership timeline
  hooks/
    useScrollReveal.js   # Scroll progress & intersection observer hooks
  App.jsx
  App.css
  index.css
  main.jsx
```

## Development

```bash
npm install
npm run dev      # Start local dev server
npm run build    # Build production bundle
npm run lint     # Run ESLint
npm run deploy   # Deploy dist/ to GitHub Pages
```

## Updating Leadership Roles

1. Add your role photos inside `public/img/leadership/`.
2. Update the entries and `photo` paths in `src/data/leadershipRoles.js`.
