'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowDownRight, ArrowRight, Check, Copy, Code2, Gamepad2, Mail, Menu, X } from 'lucide-react'

type Project = {
  title: string
  period: string
  role: string
  summary: string
  tools: string[]
  outcome: string
  order: number
}

type Profile = {
  email: string
}

export function SiteNav() {
  const [menuOpen, setMenuOpen] = useState(false)
  const links = [
    ['About', '#about'],
    ['Projects', '#projects'],
    ['Skills', '#skills'],
    ['Contact', '#contact'],
  ]

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[var(--paper)]/95 backdrop-blur-sm">
      <nav aria-label="주요 메뉴" className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="font-serif text-xl font-bold tracking-[-0.05em]" aria-label="오혜인 홈">OH<span className="text-[var(--accent)]">.</span></a>
        <div className="hidden items-center gap-9 md:flex">
          {links.map(([label, href]) => <a key={label} href={href} className="nav-link">{label}</a>)}
          <a href="#contact" className="nav-contact">연락하기 <ArrowDownRight size={14} aria-hidden="true" /></a>
        </div>
        <button type="button" className="grid size-10 place-items-center rounded-full border border-[var(--line)] md:hidden" aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
      </nav>
      {menuOpen && <div className="border-t border-[var(--line)] px-5 py-3 md:hidden">
        {links.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)} className="block border-b border-[var(--line)] py-3 text-sm font-medium">{label}</a>)}
      </div>}
    </header>
  )
}

export function ProjectGrid({ projects }: { projects: Project[] }) {
  const [selected, setSelected] = useState<Project | null>(null)
  const closeButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!selected) return
    closeButton.current?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selected])

  return <>
    <div className="grid gap-4 md:grid-cols-2">
      {projects.map((project, index) => (
        <button key={project.title} type="button" onClick={() => setSelected(project)} className={`project-card group text-left ${index === 0 ? 'project-card-primary' : ''}`} aria-label={`${project.title} 상세 보기`}>
          <div className="flex items-center justify-between gap-3">
            <span className="eyebrow">PROJECT 0{index + 1}</span>
            <span className="rounded-full bg-[var(--mint)] px-3 py-1 text-xs font-semibold text-[var(--ink)]">{project.role}</span>
          </div>
          <h3 className="mt-9 max-w-md text-balance font-serif text-2xl font-bold leading-tight tracking-[-0.04em] sm:text-3xl">{project.title}</h3>
          <p className="mt-3 line-clamp-2 max-w-lg text-sm leading-6 text-[var(--muted-ink)]">{project.summary}</p>
          <div className="mt-8 flex flex-wrap items-center gap-2">
            {project.tools.map((tool) => <span key={tool} className="tag font-mono">{tool}</span>)}
            <span className="ml-auto inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)]">자세히 보기 <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" /></span>
          </div>
        </button>
      ))}
    </div>
    {selected && <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelected(null) }}>
      <section role="dialog" aria-modal="true" aria-labelledby="project-dialog-title" className="project-dialog">
        <div className="flex items-start justify-between gap-6">
          <div><span className="eyebrow">PROJECT DETAILS</span><h2 id="project-dialog-title" className="mt-4 text-balance font-serif text-3xl font-bold tracking-[-0.04em]">{selected.title}</h2></div>
          <button ref={closeButton} type="button" onClick={() => setSelected(null)} className="grid size-10 shrink-0 place-items-center rounded-full border border-[var(--line)]" aria-label="상세 창 닫기"><X size={18} /></button>
        </div>
        <div className="mt-8 grid gap-5 border-y border-[var(--line)] py-5 sm:grid-cols-2">
          <div><p className="eyebrow">기간</p><p className="mt-2 text-sm font-medium">{selected.period}</p></div>
          <div><p className="eyebrow">역할</p><p className="mt-2 text-sm font-medium">{selected.role}</p></div>
        </div>
        <p className="mt-6 text-sm leading-7 text-[var(--muted-ink)]">{selected.summary}</p>
        <div className="mt-6"><p className="eyebrow">TOOLS</p><div className="mt-3 flex flex-wrap gap-2">{selected.tools.map((tool) => <span className="tag font-mono" key={tool}>{tool}</span>)}</div></div>
        <div className="mt-6 rounded-xl bg-[var(--soft)] p-4"><p className="eyebrow">OUTCOME</p><p className="mt-2 text-sm font-semibold">{selected.outcome}</p></div>
      </section>
    </div>}
  </>
}

export function CopyEmail({ profile }: { profile: Profile }) {
  const [copied, setCopied] = useState(false)
  const [message, setMessage] = useState('')

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setMessage('이메일 주소를 복사했습니다.')
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      setMessage('복사할 수 없습니다. 이메일 주소를 직접 선택해 주세요.')
    }
  }

  return <div className="flex flex-wrap items-center gap-3">
    <a href={`mailto:${profile.email}`} className="break-all text-lg font-semibold tracking-[-0.03em] sm:text-xl">{profile.email}</a>
    <button type="button" onClick={copyEmail} className="copy-button" aria-label="이메일 주소 복사"><span>{copied ? '복사됨' : '복사'}</span>{copied ? <Check size={15} /> : <Copy size={14} />}</button>
    <span className="sr-only" aria-live="polite">{message}</span>
  </div>
}

export function HeroActions({ email }: { email: string }) {
  return <div className="mt-8 flex flex-wrap items-center gap-3">
    <a href={`mailto:${email}`} className="icon-link" aria-label="이메일 보내기"><Mail size={17} /><span>이메일</span></a>
    <a href="#contact" className="icon-link" aria-label="블로그 및 GitHub 링크 준비 중"><Code2 size={17} /><span>Blog / GitHub</span></a>
    <a href="#projects" className="primary-button ml-0 sm:ml-2">프로젝트 보기 <ArrowDown size={15} /></a>
  </div>
}

export function GameDevCard() {
  return <div className="dev-card" aria-label="픽셀 아트 스타일 게임 개발 장면">
    <div className="dev-card-top"><span className="dev-dot" /><span className="dev-label">A SMALL WORLD IN PROGRESS</span><span className="dev-counter">01 / 02</span></div>
    <div className="pixel-scene" aria-hidden="true">
      <div className="scene-sun" />
      <div className="scene-cloud cloud-one" /><div className="scene-cloud cloud-two" />
      <div className="scene-hill hill-back" /><div className="scene-hill hill-front" />
      <div className="scene-tree tree-one"><i /><b /></div><div className="scene-tree tree-two"><i /><b /></div>
      <div className="pixel-character"><i /><b /><em /></div>
      <div className="scene-path" />
    </div>
    <div className="dev-card-bottom"><div><span className="eyebrow">NOW BUILDING</span><p className="mt-1 font-serif text-lg font-bold">작은 아이디어, 큰 세계</p></div><span className="gamepad-mark"><Gamepad2 size={22} /></span></div>
    <span className="card-sticker">PLAY<br />&nbsp;CREATE</span>
  </div>
}
