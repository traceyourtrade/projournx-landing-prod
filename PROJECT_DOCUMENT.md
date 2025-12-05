# Project Documentation

This document provides a guide for developers working on the ProJournX project. It outlines the project structure, conventions, and common development tasks.

## Getting Started

1.  Install dependencies:
    ```bash
    npm install --legacy-peer-deps
    ```
2.  Run the development server:
    ```bash
    npm run dev
    ```
3.  Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

The project follows a standard Next.js structure with some specific conventions:

```
├── .contentlayer/      # Contentlayer generated files
├── .next/              # Next.js build output
├── dev_tools/          # Development tools
├── node_modules/       # Node.js modules
├── public/             # Static assets (images, fonts, etc.)
│   └── images/
├── src/
│   ├── app/            # Application pages and layouts
│   ├── components/     # Reusable React components
│   ├── content/        # MDX content for the blog
│   ├── helpers/        # Helper functions and constants
│   ├── hooks/          # Custom React hooks
│   ├── lib/            # Utility functions
│   └── types/          # TypeScript type definitions
├── .gitignore
├── components.json
├── contentlayer.config.ts
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── README.md
└── tsconfig.json
```

### `src/app`

This directory contains all the pages of the application. Each subdirectory represents a route. For example, `src/app/about-us` corresponds to the `/about-us` route. Each page is defined by a `page.tsx` file.

### `src/components`

This directory contains all reusable React components. It is further divided into:

*   **`common`**: Components that are used across the entire application (e.g., `svgIcons.tsx`).
*   **`custom`**: Custom components that are specific to this project (e.g., `navbar.tsx`, `footer.tsx`).
*   **`pages`**: Components that are specific to a particular page. The structure of this directory mirrors the `src/app` directory. For example, components used only on the about us page are in `src/components/pages/about-us`.
*   **`ui`**: Generic UI components that can be reused in any project (e.g., `button.tsx`, `input.tsx`).

### `src/content`

This directory contains the MDX files for the blog posts. Contentlayer processes these files to generate the blog content.

### `src/helpers/constants`

This directory contains all the constants used in the application. Each file is named after the part of the application it is used in. For example, `nav_links.ts` contains the links for the navigation bar. This is the single source of truth for all the static data in the application.

### `src/hooks`

This directory contains custom React hooks.

### `src/lib`

This directory contains utility functions.

### `src/types`

This directory contains TypeScript type definitions.

## How to Add a New Page

1.  Create a new directory in `src/app`. The name of the directory will be the route of the page. For example, to create a `/new-page` route, create a `new-page` directory.
2.  Create a `page.tsx` file inside the new directory.
3.  Add the content of the page to the `page.tsx` file.
4.  If the page has specific components, create a corresponding directory in `src/components/pages`. For example, `src/components/pages/new-page`.
5.  If the page requires new constants, add a new file in `src/helpers/constants`.

## How to Add a New Component

1.  Determine the type of component you are adding (common, custom, page-specific, or UI).
2.  Create a new file in the appropriate directory in `src/components`.
3.  If the component is page-specific, create a directory for the page in `src/components/pages` if it doesn't already exist.
4.  Export the new component from the `index.ts` file in the same directory if one exists. This allows for cleaner imports.

## How to Update Constants and Data

All static data and constants are stored in `src/helpers/constants`. To update any data, find the appropriate file in this directory and modify the exported constants.

### Navbar Links

To update the navigation links, modify the `navLinks` array in `src/helpers/constants/nav_links.ts`. The `NavLink` type has the following structure:

```typescript
export type NavLink = {
    name: string;
    href: string;
    icon: React.ComponentType<any>;
    children?: Omit<NavLink, 'icon' | 'children'>[];
};
```

*   `name`: The text to display for the link.
*   `href`: The URL to navigate to. Use `"#"` for parent links with children.
*   `icon`: The icon to display next to the link in the mobile menu.
*   `children`: An optional array of child links for creating nested menus.

### Footer Links

To update the footer links, modify the `FooterLinks` array in `src/helpers/constants/nav_links.ts`.

### Social Media Links

To update the social media links, modify the `socialLinks` array in `src/helpers/constants/nav_links.ts`.

## Authentication and Cookies

The application uses a simple cookie-based authentication check in the navbar.

### Cookie

The `navbar.tsx` component checks for a cookie named `"Trace%20Your%20Trades"`. If this cookie is present, the user is considered logged in.

### Updating the UI

The `isLoggedIn` state in `navbar.tsx` is used to conditionally render the "Go to Dashboard" button or the "Login" and "Get Started" buttons. To change this behavior, modify the `checkCookie` function and the JSX in `navbar.tsx`.

## Blog Posts

Blog posts are written in MDX and stored in the `src/content/blog` directory. To add a new blog post, create a new `.mdx` file in this directory. The frontmatter of the MDX file should contain the title, date, and other metadata.

## Styling

The project uses Tailwind CSS for styling. Global styles are defined in `src/app/globals.css`. Component-specific styles are defined within the component files using Tailwind CSS classes.