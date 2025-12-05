import Link from "next/link";
import { allBlogPosts } from "contentlayer/generated";
import { ArrowRight } from "lucide-react";

export default function BlogPage() {
  const posts = allBlogPosts
    .filter((post) => !post.draft)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const featuredPost = posts[0];
  const otherPosts = posts.slice(1);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-extrabold tracking-tight text-white sm:text-6xl md:text-7xl bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          The ProJournX Blog
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-400">
          Insights, strategies, and stories from the world of trading.
        </p>
      </div>

      {posts.length > 0 && (
        <div className="grid gap-12">
          {/* Featured Post */}
          <article className="group relative">
            <Link href={featuredPost.slug} className="block">
              <div className="p-0.5 rounded-2xl bg-gradient-to-br from-white/20 to-purple-600/40 group-hover:from-white/30 group-hover:to-purple-600/50 transition-all duration-300">
                <div className="rounded-2xl bg-gray-900/80 backdrop-blur-sm p-8 flex flex-col lg:flex-row items-center gap-8 transition-all duration-300 group-hover:bg-gray-900/90">
                  <div className="lg:w-1/2 w-full h-64 lg:h-auto rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-white/10 flex items-center justify-center">
                    <p className="text-gray-400">{featuredPost.title}</p>
                  </div>
                  <div className="lg:w-1/2">
                    <div className="flex flex-wrap gap-2 mb-4">
                      {featuredPost.tags?.slice(0, 2).map((tag) => (
                        <span key={tag} className="px-3 py-1 text-xs rounded-full bg-blue-500/20 text-blue-300 border border-blue-400/30">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h2 className="text-3xl font-bold text-white mb-4 group-hover:text-blue-300 transition-colors duration-200">
                      {featuredPost.title}
                    </h2>
                    <p className="text-gray-400 line-clamp-3 mb-6">
                      {featuredPost.description}
                    </p>
                    <div className="flex items-center text-sm text-gray-500">
                      <span>{formatDate(featuredPost.date)}</span>
                      {featuredPost.author && <span className="mx-2">•</span>}
                      {featuredPost.author && <span>by {featuredPost.author}</span>}
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </article>

          {/* Other Posts */}
          {otherPosts.length > 0 && (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mt-12">
              {otherPosts.map((post) => (
                <article key={post._id} className="group relative">
                  <Link href={post.slug} className="block h-full">
                    <div className="p-0.5 h-full rounded-2xl bg-gradient-to-br from-white/20 to-purple-600/40 group-hover:from-white/30 group-hover:to-purple-600/50 transition-all duration-300">
                      <div className="rounded-2xl h-full bg-gray-900/80 backdrop-blur-sm p-6 flex flex-col transition-all duration-300 group-hover:bg-gray-900/90">
                        <div className="flex-1 mb-6">
                          <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-blue-300 transition-colors duration-200 line-clamp-2">
                            {post.title}
                          </h3>
                          <p className="text-gray-400 line-clamp-3">
                            {post.description}
                          </p>
                        </div>
                        <div className="flex items-center justify-between text-xs text-gray-500 border-t border-white/10 pt-4">
                          <span>{formatDate(post.date)}</span>
                          <div className="flex items-center text-blue-400 group-hover:text-blue-300">
                            <span>Read More</span>
                            <ArrowRight className="ml-1 w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          )}
        </div>
      )}

      {posts.length === 0 && (
        <div className="text-center py-12">
          <div className="p-[1px] rounded-xl max-w-md mx-auto bg-gradient-to-br from-white/20 via-gray-400/30 to-gray-600/40">
            <div className="bg-black/90 rounded-xl p-8">
              <h3 className="text-lg font-semibold mb-2">No posts yet</h3>
              <p className="text-sm text-muted-foreground">
                Check back soon for our latest insights and stories.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}