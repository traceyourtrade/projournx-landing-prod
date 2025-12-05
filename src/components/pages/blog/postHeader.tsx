const PostHeader = ({ post }: { post: any }) => {
  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <header className="mb-12">
      <div className="rounded-xl">
        <div className="mb-6">
          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {post.tags.map((tag: string) => (
                <span
                  key={tag}
                  className="inline-block px-3 py-1 text-xs rounded-full
                    bg-gradient-to-r from-blue-500/20 to-purple-500/20
                    border border-blue-400/30 text-blue-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          <h1 className="text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-white via-blue-200 to-purple-300 bg-clip-text text-transparent">
            {post.title}
          </h1>

          <p className="text-lg text-muted-foreground mb-6">
            {post.description}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-6 border-t border-gray-700/50">
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            {post.lastModified && (
              <>
                <span>•</span>
                <span>Updated {formatDate(post.lastModified)}</span>
              </>
            )}
          </div>

          {post.author && (
            <div className="text-sm">
              <span className="text-muted-foreground">by </span>
              <span className="text-blue-300 font-medium">{post.author}</span>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default PostHeader;
