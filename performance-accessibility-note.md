# Performance and Accessibility Note
## Performance Optimization
- CSS variables are used to avoid repeating color and spacing values.
- A single stylesheet handles both light and dark themes using `data-theme="dark"`.
- Transitions are limited to colour, transform, and box-shadow for smooth performance.
- Animations use `transform` and `opacity`, which are GPU-friendly properties.
- Container queries adjust card layout without JavaScript.
- `prefers-reduced-motion` disables or minimizes animations for users who prefer reduced motion.
## Accessibility Features
- Semantic HTML elements: `header`, `nav`, `main`, `section`, `article`, `aside`, `footer`.
- Proper heading hierarchy: one `h1`, followed by `h2` and `h3`.
- Skip-to-content link for keyboard users.
- Theme toggle button has an accessible name using `aria-label`.
- Theme changes are announced through the button state.
- Colour contrast is maintained in both light and dark themes.
- Focus styles are visible for keyboard navigation.
- Reduced motion preference is respected.
## Browser Testing
- Light mode tested.
- Dark mode tested.
- Theme toggle tested.
- Hover effects tested.
- Container query tested by resizing the dashboard card container.
- Reduced motion tested by enabling “Reduce motion” in operating system settings.