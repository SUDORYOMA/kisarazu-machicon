import { Link } from "react-router-dom";
import { formatDate, type BlogPost } from "@/lib/blog";

// 生成サムネイル（/images/blog/*.jpg）にはカード用の軽量版 *.card.jpg がある。手で置いた写真はそのまま
function cardImage(src: string): string {
  return /^\/images\/blog\/[^/]+\.jpg$/.test(src) ? src.replace(/\.jpg$/, ".card.jpg") : src;
}

export default function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Link
      to={`/blog/${post.slug}`}
      className="card card-hover group block overflow-hidden cursor-pointer"
    >
      {/* Thumbnail */}
      <div className="aspect-[16/9] overflow-hidden">
        {post.thumbnail ? (
          <img
            src={cardImage(post.thumbnail)}
            alt={post.title}
            loading="lazy"
            decoding="async"
            width={640}
            height={360}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full bg-paper flex items-center justify-center p-6">
            <p className="head-jp text-lg text-center line-clamp-3">
              {post.title}
            </p>
          </div>
        )}
      </div>

      {/* Body */}
      <div className="p-5">
        <div className="flex items-center gap-2 mb-3">
          <span className="bg-rose-50 text-rose-700 text-sm font-bold px-2.5 py-1 rounded-full">
            {post.category}
          </span>
          <span className="text-sm text-ink-mute">{formatDate(post.date)}</span>
        </div>
        <h3 className="text-base font-black text-ink leading-snug mb-2 group-hover:text-rose-600 transition-colors line-clamp-2">
          {post.title}
        </h3>
        <p className="text-ink-mute text-[15px] leading-[1.9] line-clamp-3">{post.excerpt}</p>
        <div className="mt-4 inline-flex items-center gap-1 text-rose-600 text-sm font-bold">
          続きを読む
          <i className="ri-arrow-right-line" />
        </div>
      </div>
    </Link>
  );
}
