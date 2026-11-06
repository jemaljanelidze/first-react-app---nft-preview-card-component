# Frontend Mentor - NFT preview card component solution

This is a solution to the [NFT preview card component challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/nft-preview-card-component-SbdUL_w0U). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Overview

### The challenge

Users should be able to:

- View the optimal layout depending on their device's screen size
- See hover states for interactive elements

### Links

- Live Site URL: [Add live site URL here](https://your-live-site-url.com)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- Mobile-first workflow
- Component-based architecture
- [React](https://react.dev/) - JavaScript library for building UI
- [Vite](https://vitejs.dev/) - Frontend build tool

### What I learned

This was my first React project, and I focused on breaking the UI into reusable components. The card is split into three parts: `CardImage`, `CardBody`, and `CardCreator`, which keeps the code organized and easier to maintain.

I used CSS custom properties for the design system colors from the style guide:

```css
:root {
  --color-primary-soft-blue: hsl(215, 51%, 70%);
  --color-primary-cyan: hsl(178, 100%, 50%);
  --color-neutral-bg-main: hsl(217, 54%, 11%);
  --color-neutral-bg-card: hsl(216, 50%, 16%);
}
```

For hover effects on the NFT image, I layered an overlay and view icon with opacity transitions:

```css
.card__image:hover .card__image--overlay {
  opacity: 1;
}

.card__image:hover .card__image--view {
  opacity: 1;
}
```

I also practiced responsive design with media queries for desktop screens (1440px) and added interactive hover states on the card title, creator name, and avatar.

## Author

- GitHub - [@jemaljanelidze](https://github.com/jemaljanelidze)
- Frontend Mentor - [@yourusername](https://www.frontendmentor.io/profile/yourusername)

## Acknowledgments

- [Frontend Mentor](https://www.frontendmentor.io/) for providing this challenge and design assets
