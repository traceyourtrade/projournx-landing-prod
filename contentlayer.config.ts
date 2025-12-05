import { defineDocumentType, makeSource } from "contentlayer/source-files";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { visit } from "unist-util-visit";
import { toString } from "mdast-util-to-string";


const computedFields = {
  slug: {
    type: "string" as const,
    resolve: (doc: any) => `/${doc._raw.flattenedPath}`,
  },
  slugAsParams: {
    type: "string" as const,
    resolve: (doc: any) => doc._raw.flattenedPath.split("/").slice(1).join("/"),
  },
  headings: {
    type: "json" as const,
    resolve: async (doc: any) => {
      const { remark } = await import("remark");
      const remarkMdx = (await import("remark-mdx")).default;
      
      const headings: Array<{
        level: number;
        text: string;
        slug: string;
      }> = [];

      const processor = remark().use(remarkMdx);
      const tree = processor.parse(doc.body.raw);

      visit(tree, 'heading', (node: any) => {
        const text = toString(node);
        const slug = text
          .toLowerCase()
          .replace(/\s+/g, "-")
          .replace(/[^a-z0-9-]/g, "");
        
        headings.push({
          level: node.depth,
          text,
          slug,
        });
      });

      return headings;
    },
  },
};

export const BlogPost = defineDocumentType(() => ({
  name: "BlogPost",
  filePathPattern: `blog/**/*.mdx`,
  contentType: "mdx",
  fields: {
    title: { type: "string", required: true },
    description: { type: "string", required: true },
    date: { type: "date", required: true },
    lastModified: { type: "date", required: false },
    draft: { type: "boolean", required: false, default: false },
    tags: { type: "list", of: { type: "string" }, required: false },
    author: { type: "string", required: false },
  },
  computedFields,
}));

const defaultSource = makeSource({
  contentDirPath: "src/content",
  documentTypes: [BlogPost],
  mdx: {
    remarkPlugins: [remarkGfm],
    rehypePlugins: [
      rehypeSlug,
      [
        rehypePrettyCode as any,
        {
          theme: "one-dark-pro",
          onVisitLine(node : any) {
            // Prevent lines from collapsing in height if they are empty
            if (node.children.length === 0) {
              node.children = [{ type: "text", value: " " }];
            }
          },
          onVisitHighlightedLine(node : any) {
            node.properties.className.push("line--highlighted");
          },
          onVisitHighlightedWord(node : any) {
            node.properties.className = ["word--highlighted"];
          }
        }
      ],
      [
        rehypeAutolinkHeadings,
        {
          properties: {
            className: ["anchor"],
            ariaHidden: "true",
            ariaLabel: "Link to section",
            tabIndex: -1,
            style: "opacity: 0.75; font-size: 0.875rem; vertical-align: middle; margin-left: 0.375rem;"
          },
        }
      ]
    ],
  }
});

export default defaultSource;