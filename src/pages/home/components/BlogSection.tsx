import { Link } from "react-router-dom";
import BlogCard from "@/components/BlogCard";
import { getPosts } from "@/lib/blog";
import SectionHead from "@/components/SectionHead";

export default function BlogSection() {
  const posts = getPosts(3);
  if (posts.length === 0) return null;

  return (
    <section id="blog" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <SectionHead
          kicker="お知らせ"
          title="お知らせ・ブログ"
          lead="開催レポートや次回のご案内、初めての方向けの情報をお届けします。"
        />

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>

        {/* 一覧へ */}
        <div className="text-center mt-12">
          <Link
            to="/blog"
            className="whitespace-nowrap inline-flex items-center gap-2 bg-ink text-white font-bold px-8 py-3.5 rounded-full hover:bg-ink-soft transition-colors cursor-pointer text-base"
          >
            <i className="ri-article-line" />
            ブログ一覧を見る
          </Link>
        </div>
      </div>
    </section>
  );
}
