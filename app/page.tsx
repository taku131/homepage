import Link from "next/link";
import { SectionTitle } from "@/components/SectionTitle";
import { Tag } from "@/components/Tag";
import {
  portfolioItems,
  profile,
  researchTopics,
  skills,
} from "@/data/site";

export default function Home() {
  return (
    <main>
      <section className="bg-nikkeiBlue px-5 pb-16 pt-12 text-white md:px-8 md:pb-24 md:pt-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div>
              <p className="text-sm font-black tracking-[0.26em] text-white/75">
                {profile.romanName}
              </p>
              <h1 className="mt-8 max-w-5xl text-6xl font-black leading-[0.95] tracking-wide sm:text-7xl md:text-8xl lg:text-9xl">
                CONNECT
                <br />
                REAL AND
                <br />
                DIGITAL
                <br />
                SPACE
              </h1>
            </div>
            <div className="max-w-xl lg:pb-8">
              <p className="text-2xl font-black leading-relaxed md:text-3xl">
                {profile.tagline}
              </p>
              <div className="mt-8 border-l-4 border-white pl-6">
                <p className="text-3xl font-black">{profile.name}</p>
                <p className="mt-2 text-base font-bold text-white/75">
                  {profile.affiliation}
                </p>
              </div>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  href="/portfolio"
                  className="border-2 border-white bg-white px-8 py-4 text-sm font-black tracking-[0.18em] text-nikkeiBlue transition hover:bg-transparent hover:text-white"
                >
                  PORTFOLIO
                </Link>
                <Link
                  href="/blog"
                  className="border-2 border-white px-8 py-4 text-sm font-black tracking-[0.18em] text-white transition hover:bg-white hover:text-nikkeiBlue"
                >
                  BLOG
                </Link>
              </div>
            </div>
          </div>
          <div className="mt-16 border-t border-white/30 pt-6">
            <p className="text-xs font-black tracking-[0.22em] text-white/65">
              RESEARCH KEYWORDS
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              {researchTopics.map((topic) => (
                <Tag key={topic} inverse>
                  {topic}
                </Tag>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            eyebrow="ABOUT"
            title="現実を、扱える3Dへ。"
            description="XR、3D再構成、コンピュータビジョンを中心に、現実空間の情報をデジタル上で扱う技術に興味を持っています。研究と開発の両面から、実世界とデジタル空間をつなぐシステムを探っています。"
          />
          <div className="grid gap-6 md:grid-cols-3">
            {portfolioItems.map((item) => (
              <article
                key={item.title}
                className="border border-ink/15 bg-white p-7 transition duration-200 hover:-translate-y-1 hover:shadow-xl"
              >
                <p className="text-xs font-black tracking-[0.2em] text-nikkeiBlue">
                  {item.label}
                </p>
                <h3 className="mt-5 text-2xl font-black leading-snug">
                  {item.title}
                </h3>
                <p className="mt-5 text-sm font-medium leading-7 text-ink/70">
                  {item.summary}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink px-5 py-20 text-white md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            eyebrow="SKILLS"
            title="技術スタック"
            description="研究で扱う3D・Vision系の技術から、WebシステムやXRアプリケーション開発まで。"
            inverse
          />
          <div className="grid gap-6 md:grid-cols-3">
            {Object.entries(skills).map(([group, items]) => (
              <div key={group} className="border border-white/20 p-7">
                <h3 className="text-xl font-black tracking-wide">{group}</h3>
                <div className="mt-6 flex flex-wrap gap-3">
                  {items.map((skill) => (
                    <Tag key={skill} inverse>
                      {skill}
                    </Tag>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <SectionTitle
            eyebrow="PRESENTATION"
            title="SSII2026"
            description="第32回画像センシングシンポジウム SSII2026で、卒業研究に関するポスター発表を実施しました。MR家具配置支援アプリケーションの開発と、意思決定支援に関する評価結果について発表しました。"
          />
          <div className="bg-paleBlue p-8 md:p-12">
            <p className="text-sm font-black tracking-[0.2em] text-nikkeiBlue">
              CONTACT
            </p>
            <h2 className="mt-4 text-4xl font-black md:text-5xl">
              GitHubから活動を確認できます。
            </h2>
            <p className="mt-5 text-base font-bold leading-8 text-ink/70">
              メールアドレスは公開せず、まずはGitHubを中心に研究・開発の情報を整理します。
            </p>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex border-2 border-ink px-8 py-4 text-sm font-black tracking-[0.18em] transition hover:bg-ink hover:text-white"
            >
              GITHUB
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
