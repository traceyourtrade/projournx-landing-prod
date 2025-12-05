import Link from "next/link";

const Breadcrumbs = ({ post }: { post: any }) => {
  return (
    <nav className="mb-8" aria-label="Breadcrumb">
      <div className="p-[1px] rounded-lg bg-gradient-to-r from-white/10 via-blue-400/20 to-purple-400/20 inline-block">
        <div className="bg-black/80 rounded-lg px-4 py-2">
          <ol className="flex items-center space-x-2 text-sm">
            <li>
              <Link 
                href="/" 
                className="text-muted-foreground hover:text-blue-300 transition-colors duration-200"
              >
                Home
              </Link>
            </li>
            <li className="text-muted-foreground">/</li>
            <li>
              <Link 
                href="/blog" 
                className="text-muted-foreground hover:text-blue-300 transition-colors duration-200"
              >
                Blog
              </Link>
            </li>
            <li className="text-muted-foreground">/</li>
            <li className="text-blue-300 font-medium truncate max-w-[200px]">
              {post.title}
            </li>
          </ol>
        </div>
      </div>
    </nav>
  );
}

export default Breadcrumbs;