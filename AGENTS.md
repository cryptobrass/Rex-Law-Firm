# Development instructions

- Follow the existing project structure and TanStack Start conventions.
- Use React and TypeScript; keep the main starter application component in `src/index.tsx`.
- Add route modules under `src/routes` and use TanStack Router for navigation.
- Build reusable components in `src/components`; prefer the existing shadcn/ui-compatible components and utilities.
- Use Lucide React for icons and Framer Motion for restrained, accessible animations.
- Keep layouts responsive and account for keyboard navigation, focus states, and reduced motion.
- Use the design tokens in `src/index.css` rather than introducing one-off colors or spacing values.
- Keep code organised in the existing `components`, `hooks`, `lib`, `assets`, `pages`, `styles`, and `types` areas.
- Avoid unnecessary dependencies and do not add duplicate or conflicting framework packages.
- Do not modify unrelated files.
- Never expose environment secrets; only public Supabase URL and anon/publishable keys may be used in client-side variables.
- Keep Supabase optional unless a project explicitly configures it.
- Maintain compatibility with TanStack Start, Vite, and the selected deployment platform.
- Run the relevant type check, lint, and build after code changes.
