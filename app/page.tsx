import { ArrowUpRight, BookOpen, BriefcaseBusiness, Code2, Layers3, Sparkles } from 'lucide-react'
import { CopyEmail, GameDevCard, HeroActions, ProjectGrid, SiteNav } from '@/components/portfolio-interactions'
import { cms } from '@/lib/cms'

export default async function Page() {
  const [profileEntry, projectEntries] = await Promise.all([
    cms.getEntry('profile', 'hyein'),
    cms.getEntries('projects'),
  ])

  if (!profileEntry) throw new Error('포트폴리오 프로필 콘텐츠를 찾을 수 없습니다.')
  const profile = profileEntry.data
  const projects = projectEntries.map((entry) => entry.data).sort((a, b) => a.order - b.order)

  return (
    <>
      <SiteNav />
      <main id="top">
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-16 sm:px-8 sm:pb-24 sm:pt-24 lg:grid-cols-[1.08fr_.92fr] lg:gap-16 lg:py-28">
            <div className="relative z-10">
              <div className="hero-badge"><span className="badge-pixel" aria-hidden="true" />{profile.badge}</div>
              <p className="eyebrow mt-8">HELLO, I’M</p>
              <h1 id="hero-title" className="mt-2 font-serif text-6xl font-bold tracking-[-0.075em] sm:text-8xl">{profile.name}<span className="text-[var(--accent)]">.</span></h1>
              <p className="mt-4 text-lg font-medium tracking-[-0.02em] text-[var(--muted-ink)] sm:text-xl">{profile.role}</p>
              <blockquote className="mt-8 max-w-xl border-l-2 border-[var(--accent)] pl-5 text-balance text-base leading-8 text-[var(--ink)] sm:text-lg">“{profile.quote}”</blockquote>
              <HeroActions email={profile.email} />
              <div className="mt-12 flex items-center gap-3 text-xs font-medium text-[var(--muted-ink)]"><span className="status-dot" /> OPEN TO COLLABORATION <span className="h-px w-10 bg-[var(--line)]" /> SEOUL, KR</div>
            </div>
            <div className="mx-auto w-full max-w-[470px] lg:ml-auto"><GameDevCard /></div>
          </div>
          <div className="hero-side-note" aria-hidden="true">STORY × SYSTEM × PLAY</div>
        </section>

        <section id="about" className="section-wrap scroll-mt-24" aria-labelledby="about-title">
          <div className="section-heading"><span className="section-kicker">01 / A LITTLE ABOUT ME</span><h2 id="about-title" className="section-title">게임을 향한 호기심을<br className="hidden sm:block" /> 경험으로 만들어갑니다<span className="text-[var(--accent)]">.</span></h2></div>
          <div className="about-grid">
            <div className="about-copy"><p className="max-w-2xl text-base leading-8 text-[var(--muted-ink)]">{profile.intro}</p><div className="mt-7 flex flex-wrap gap-2">{profile.keywords.map((keyword) => <span className="keyword-pill" key={keyword}>#{keyword}</span>)}</div></div>
            <div className="education-card"><div className="flex items-start justify-between gap-4"><span className="icon-tile"><BookOpen size={20} /></span><span className="eyebrow">EDUCATION</span></div><h3 className="mt-7 text-lg font-bold tracking-[-0.03em]">{profile.school}</h3><p className="mt-2 text-sm leading-6 text-[var(--muted-ink)]">{profile.education}</p><div className="mt-6 flex items-center gap-2 text-xs font-semibold text-[var(--accent)]"><Sparkles size={14} /> 배움과 창작을 함께</div></div>
          </div>
          <div className="value-callout"><span className="value-mark">“</span><p>{profile.value}</p><span className="value-caption">HOW I WORK</span></div>
        </section>

        <section id="projects" className="section-wrap projects-section scroll-mt-24" aria-labelledby="projects-title">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end"><div className="section-heading"><span className="section-kicker">02 / SELECTED WORK</span><h2 id="projects-title" className="section-title">프로젝트 & 경험<span className="text-[var(--accent)]">.</span></h2></div><p className="max-w-xs pb-1 text-sm leading-6 text-[var(--muted-ink)]">기획부터 제작까지, 생각을 플레이 가능한 경험으로 옮긴 기록입니다.</p></div>
          <div className="mt-10"><ProjectGrid projects={projects} /></div>
        </section>

        <section id="skills" className="section-wrap scroll-mt-24" aria-labelledby="skills-title">
          <div className="section-heading"><span className="section-kicker">03 / TOOLS I USE</span><h2 id="skills-title" className="section-title">생각을 만드는 도구들<span className="text-[var(--accent)]">.</span></h2></div>
          <div className="skills-list mt-10">
            {profile.skills.map((skill, index) => {
              const Icon = index === 0 ? BriefcaseBusiness : index === 1 ? Layers3 : Code2
              return <article className="skill-row" key={skill.category}><div className="skill-category"><span className="icon-tile"><Icon size={19} /></span><h3>{skill.category}</h3></div><p className="skill-tools">{skill.tools}</p><p className="skill-detail">{skill.detail}</p></article>
            })}
          </div>
        </section>

        <section id="contact" className="contact-section scroll-mt-24" aria-labelledby="contact-title">
          <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:flex-row lg:items-end lg:justify-between">
            <div><span className="section-kicker">04 / LET’S TALK</span><h2 id="contact-title" className="mt-6 max-w-2xl text-balance font-serif text-3xl font-bold leading-tight tracking-[-0.05em] sm:text-5xl">함께 성장할 프로젝트나<br className="hidden sm:block" /> 협업 제안은 언제든 환영합니다!</h2><div className="mt-8"><CopyEmail profile={profile} /></div></div>
            <a className="instagram-link" href={profile.instagramUrl} target="_blank" rel="noreferrer"><span>INSTAGRAM</span><strong>{profile.instagram}</strong><ArrowUpRight size={18} /></a>
          </div>
        </section>
      </main>
      <footer className="footer"><a href="#top" className="font-serif text-lg font-bold tracking-[-0.05em]">OH<span className="text-[var(--accent)]">.</span></a><span>© {new Date().getFullYear()} 오혜인. ALL RIGHTS RESERVED.</span><a href="#top" className="footer-top">BACK TO TOP <ArrowUpRight size={13} /></a></footer>
    </>
  )
}
