import type { Metadata } from "next";
import { SectionTitle } from "@/components/SectionTitle";
import { blogPosts } from "@/data/site";

export const metadata: Metadata = {
  title: "Blog",
  description: "江原拓郎の研究・開発に関するブログ一覧です。",
};

export default function BlogPage() {
  return (
    <main>
      <section className="bg-nikkeiBlue px-5 py-20 text-white md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-black tracking-[0.26em] text-white/70">
            NOTES AND LOGS
          </p>
          <h1 className="mt-8 text-7xl font-black leading-none tracking-wide md:text-9xl">
            BLOG
          </h1>
          <p className="mt-8 max-w-2xl text-xl font-bold leading-9 text-white/80">
            研究の進捗、XRアプリ開発、3D再構成に関するメモをまとめていく予定です。
          </p>
        </div>
      </section>

      <section className="px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            eyebrow="COMING SOON"
            title="仮記事一覧"
            description="CMSやMarkdown連携はまだ行わず、まずは公開サイトとしての見た目と導線を整えています。"
          />
          <div className="grid gap-6 md:grid-cols-3">
            {blogPosts.map((post) => (
              <article
                key={post.title}
                className="group flex min-h-80 flex-col justify-between border border-ink/15 bg-white p-7 transition duration-200 hover:-translate-y-1 hover:bg-nikkeiBlue hover:text-white hover:shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-xs font-black tracking-[0.2em] text-nikkeiBlue group-hover:text-white/70">
                      {post.category}
                    </p>
                    <p className="text-xs font-black tracking-[0.16em] text-ink/45 group-hover:text-white/60">
                      {post.date}
                    </p>
                  </div>
                  <h2 className="mt-8 text-2xl font-black leading-snug">
                    {post.title}
                  </h2>
                  <p className="mt-5 text-sm font-medium leading-7 text-ink/70 group-hover:text-white/80">
                    {post.excerpt}
                  </p>
                </div>
                <p className="mt-10 text-sm font-black tracking-[0.18em]">
                  READ LATER
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
