import type { Metadata } from "next";
import { SectionTitle } from "@/components/SectionTitle";
import { Tag } from "@/components/Tag";
import { portfolioItems } from "@/data/site";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "江原拓郎の研究、卒業研究、開発経験をまとめたポートフォリオです。",
};

export default function PortfolioPage() {
  return (
    <main>
      <section className="bg-nikkeiBlue px-5 py-20 text-white md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-black tracking-[0.26em] text-white/70">
            RESEARCH AND PROJECTS
          </p>
          <h1 className="mt-8 text-6xl font-black leading-none tracking-wide sm:text-7xl md:text-9xl">
            PORTFOLIO
          </h1>
          <p className="mt-8 max-w-3xl text-xl font-bold leading-9 text-white/80">
            3D再構成、Mixed Reality、Webシステム開発を中心に、研究と実装の両面から取り組んできた内容をまとめています。
          </p>
        </div>
      </section>

      <section className="px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            eyebrow="WORKS"
            title="研究と開発"
            description="現在の研究、卒業研究、研究室内システムの開発経験をカード形式で整理しています。"
          />
          <div className="space-y-8">
            {portfolioItems.map((item, index) => (
              <article
                key={item.title}
                className="grid gap-8 border border-ink/15 bg-white p-7 transition duration-200 hover:-translate-y-1 hover:shadow-xl md:grid-cols-[0.65fr_1.35fr] md:p-10"
              >
                <div>
                  <p className="text-xs font-black tracking-[0.2em] text-nikkeiBlue">
                    0{index + 1} / {item.label}
                  </p>
                  <h2 className="mt-6 text-3xl font-black leading-tight md:text-4xl">
                    {item.title}
                  </h2>
                </div>
                <div>
                  <p className="text-base font-bold leading-8 text-ink/78">
                    {item.summary}
                  </p>
                  <p className="mt-5 text-sm font-medium leading-7 text-ink/65">
                    {item.details}
                  </p>
                  <div className="mt-7 flex flex-wrap gap-3">
                    {item.tags.map((tag) => (
                      <Tag key={tag}>{tag}</Tag>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
