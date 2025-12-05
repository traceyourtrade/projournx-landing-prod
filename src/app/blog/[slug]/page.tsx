import { allBlogPosts } from "contentlayer/generated";
import { notFound } from "next/navigation";

import { Mdx } from "@/components/mdx-components";
import {
  BreadCrumbs,
  PostHeader,
  TableOfContents
} from "@/components/pages/blog";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const generateStaticParams = () =>
  allBlogPosts.map((post) => ({
    slug: post.slugAsParams,
  }));

const getPostFromParams = (slug: string) => {
  const post = allBlogPosts.find((post) => post.slugAsParams === slug);

  if (!post) {
    notFound();
  }

  return post;
};

const Page = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const { slug } = await params;
  const post = getPostFromParams(slug);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <BreadCrumbs post={post} />
      <div className="flex flex-col lg:flex-row lg:gap-x-12 mt-8">
        <div className={cn("w-full", {
          "lg:w-3/4": post.headings && post.headings.length > 0,
        })}>
          <article>
            <PostHeader post={post} />
            <div className="prose dark:prose-invert max-w-none mt-8">
              <Mdx code={post.body.code} />
            </div>
          </article>
        </div>
        {post.headings && post.headings.length > 0 && (
          <div className="hidden lg:block lg:w-1/4">
            <TableOfContents headings={post.headings} />
          </div>
        )}
      </div>
    </div>
  );
}

export default Page;