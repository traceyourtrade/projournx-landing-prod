# How to Write a Blog Post

This guide explains how to create and write a new blog post for the ProJournX website.

## Creating a New Blog Post

1.  Navigate to the `src/content/blog` directory.
2.  Create a new file with the `.mdx` extension. The name of the file will be the URL slug for the blog post. For example, `my-new-post.mdx` will be available at `/blog/my-new-post`.

## Writing Content

Blog posts are written in MDX, which is a combination of Markdown and JSX. You can use standard Markdown syntax for formatting text, and you can also use React components within your content.

### Frontmatter

At the beginning of each blog post, you must include a frontmatter section. This section contains metadata about the post. The frontmatter is written in YAML format and is enclosed by three dashes (`---`).

Here is an example of the frontmatter:

```yaml
---
title: Understanding Volatility in Trading
description: Discover how smart traders manage risk with position sizing, stop-losses, and risk-reward ratios.
date: 2025-06-06
lastModified: 2025-06-06
draft: false
tags: [Trading]
author: Himanshu Parwal
---
```

#### Frontmatter Fields

*   `title` (required): The title of the blog post. This will be displayed at the top of the page.
*   `description` (required): A brief summary of the blog post. This is used for SEO and for displaying a preview of the post.
*   `date` (required): The publication date of the blog post. Use the format `YYYY-MM-DD`.
*   `lastModified` (optional): The date the blog post was last modified. Use the format `YYYY-MM-DD`.
*   `draft` (optional): Set to `true` to prevent the blog post from being published. Defaults to `false`.
*   `tags` (optional): An array of tags related to the blog post. These are used for categorization.
*   `author` (optional): The name of the author of the blog post.

### Body

Below the frontmatter, you can write the content of your blog post using MDX. You can use all standard Markdown features, such as headings, lists, links, and code blocks.

```mdx
## This is a Heading

This is a paragraph of text. You can use **bold** and *italic* text.

- This is a list item
- This is another list item

[This is a link](https://example.com)

```

### Using Components

You can also import and use React components in your MDX files. For example, you can use the `Callout` component to add a highlighted box to your content.

```mdx
import { Callout } from '@/components/callout';

<Callout type="info">
  This is an informational callout.
</Callout>
```

## Final Steps

Once you have finished writing your blog post, save the file. The website will automatically rebuild and your new blog post will be available.
