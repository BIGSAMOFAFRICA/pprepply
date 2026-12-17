'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Github, Linkedin, Mail, Rocket, Target, Zap } from 'lucide-react';

const SKILLS = [
  { name: 'Next.js', logo: '/icons/brands/nextjs.svg' },
  { name: 'React', logo: '/icons/brands/react.svg' },
  { name: 'TypeScript', logo: '/icons/brands/typescript.svg' },
  { name: 'Tailwind CSS', logo: '/icons/brands/tailwindcss.svg' },
  { name: 'Prisma', logo: '/icons/brands/prisma.svg' },
  { name: 'PostgreSQL', logo: '/icons/brands/postgresql.svg' },
  { name: 'Supabase', logo: '/icons/brands/supabase.svg' },
  { name: 'Clerk', logo: '/icons/brands/clerk.svg' },
  { name: 'GitHub', logo: '/icons/brands/github.svg' },
];

const PRINCIPLES = [
  { icon: Rocket, title: 'Ship and learn', text: 'Build useful products, release early, and improve continuously.' },
  { icon: Target, title: 'Solve real problems', text: 'Create tools that developers and teams can use every day.' },
  { icon: Zap, title: 'Keep it simple', text: 'Favor clear systems, focused experiences, and maintainable code.' },
];

const SOCIAL_LINKS = [
  { icon: Github, label: 'GitHub', href: 'https://github.com' },
  { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com' },
  { icon: Mail, label: 'Email', href: 'mailto:hello@example.com' },
];

export default function CreatorSection() {
  return (
    <section className="py-24 px-4 sm:px-6 bg-[#F8F7FC] border-t border-line">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex px-3 py-1 rounded-full bg-primary-soft text-primary text-xs font-semibold">
            Behind the code
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-ink tracking-tight mt-4">
            Meet the creator
          </h2>
        </div>

        <div className="grid lg:grid-cols-[360px_1fr] gap-8 items-stretch mb-16">
          <div className="relative min-h-[360px] lg:min-h-[420px] overflow-hidden rounded-3xl border border-line bg-white shadow-soft">
            <Image
              src="/resized_IMG_4462.jpeg.jpg"
              alt="Olabisi Samuel Ayomide"
              fill
              className="object-cover"
              priority
            />
          </div>

          <article className="rounded-3xl border border-line bg-white p-6 sm:p-9 shadow-soft">
            <h3 className="text-2xl font-bold text-ink mb-1">Olabisi Samuel Ayomide</h3>
            <p className="text-sm font-semibold text-primary mb-6">Developer and technology enthusiast</p>
            <div className="space-y-4 text-sm sm:text-base text-ink-muted leading-relaxed">
              <p>
                I build modern web applications and developer tools with a focus on solving practical problems.
                My journey began with curiosity about how software is made, then grew into a commitment to learning
                and shipping useful products.
              </p>
              <p>
                Preppy was created to help developers turn GitHub activity into a clearer professional story.
                It combines portfolio signals, repository insights, and practical recommendations in one focused experience.
              </p>
              <p>
                I believe the best way to improve is to build consistently, share what you learn, and keep the
                developer community at the center of the process.
              </p>
            </div>
          </article>
        </div>

        <div className="mb-16">
          <div className="text-center mb-8">
            <h3 className="text-2xl sm:text-3xl font-bold text-ink">Principles</h3>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {PRINCIPLES.map((principle) => {
              const Icon = principle.icon;
              return (
                <div key={principle.title} className="rounded-2xl border border-line bg-white p-6 shadow-soft">
                  <div className="w-11 h-11 rounded-xl bg-primary-soft text-primary flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="text-base font-bold text-ink mb-2">{principle.title}</h4>
                  <p className="text-sm text-ink-muted leading-relaxed">{principle.text}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mb-16">
          <div className="text-center mb-8">
            <h3 className="text-2xl sm:text-3xl font-bold text-ink">Tech stack</h3>
            <p className="text-sm text-ink-muted mt-2">Tools used to build and improve Preppy</p>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-3">
            {SKILLS.map((skill) => (
              <div key={skill.name} className="min-w-0 rounded-2xl border border-line bg-white p-3 text-center shadow-soft">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={skill.logo} alt="" className="w-8 h-8 mx-auto mb-2 object-contain" />
                <p className="text-[11px] font-semibold text-ink truncate">{skill.name}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-primary/20 bg-primary-subtle p-7 sm:p-10 text-center">
          <h3 className="text-2xl sm:text-3xl font-bold text-ink mb-3">Build a stronger GitHub profile</h3>
          <p className="text-sm sm:text-base text-ink-muted max-w-xl mx-auto mb-7">
            Turn your code activity into a clear, actionable portfolio report.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/sign-up"
              className="inline-flex min-h-11 items-center justify-center rounded-xl bg-primary px-6 text-sm font-semibold text-white shadow-pill hover:bg-primary-hover"
            >
              Try Preppy
            </Link>
            {SOCIAL_LINKS.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="inline-flex w-11 h-11 items-center justify-center rounded-xl border border-line bg-white text-ink-muted hover:text-primary transition-colors"
                >
                  <Icon className="w-5 h-5" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
