/* eslint-disable @next/next/no-img-element */
import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import type { ResumeData } from "@/data/types";
import { languageSwitchHref } from "@/lib/language";
import Link from "next/link";
import Markdown from "react-markdown";
import ContactSection from "@/components/section/contact-section";
import ProjectsSection from "@/components/section/projects-section";
import WorkSection from "@/components/section/work-section";
import { ArrowUpRight, GraduationCap, Languages, MapPin } from "lucide-react";

const BLUR_FADE_DELAY = 0.04;

function formatRange(start: string, end: string) {
  return [start, end].filter(Boolean).join(" - ");
}

export default function PortfolioPage({ data }: { data: ResumeData }) {
  return (
    <main lang={data.lang} className="min-h-dvh flex flex-col gap-14 relative">
      <section id="hero">
        <div className="mx-auto w-full max-w-2xl space-y-8">
          <div className="gap-2 gap-y-6 flex flex-col md:flex-row justify-between">
            <div className="gap-3 flex flex-col order-2 md:order-1">
              <BlurFade delay={BLUR_FADE_DELAY}>
                <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  {data.headline}
                </p>
              </BlurFade>
              <BlurFadeText
                delay={BLUR_FADE_DELAY}
                className="text-3xl font-semibold tracking-tighter sm:text-4xl lg:text-5xl"
                yOffset={8}
                text={data.greeting}
              />
              <BlurFadeText
                className="text-muted-foreground max-w-[600px] md:text-lg lg:text-xl"
                delay={BLUR_FADE_DELAY}
                text={data.description}
              />
              <BlurFade delay={BLUR_FADE_DELAY * 2}>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  <Link
                    href={data.locationLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <MapPin className="size-4" aria-hidden />
                    {data.location}
                  </Link>
                  <a
                    href={languageSwitchHref(data)}
                    hrefLang={data.lang === "en" ? "ja" : "en"}
                    lang={data.lang === "en" ? "ja" : "en"}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-background px-3 h-7 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                  >
                    <Languages className="size-4" aria-hidden />
                    {data.labels.switchLanguage}
                  </a>
                </div>
              </BlurFade>
            </div>
            <BlurFade delay={BLUR_FADE_DELAY} className="order-1 md:order-2">
              <Avatar className="size-24 md:size-32 border rounded-full shadow-lg ring-4 ring-muted">
                <AvatarImage alt={data.name} src={data.avatarUrl} className="object-cover" />
                <AvatarFallback>{data.initials}</AvatarFallback>
              </Avatar>
            </BlurFade>
          </div>
        </div>
      </section>

      <section id="about">
        <div className="flex min-h-0 flex-col gap-y-4">
          <BlurFade delay={BLUR_FADE_DELAY * 3}>
            <h2 className="text-xl font-bold">{data.labels.about}</h2>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 4}>
            <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
              <Markdown>{data.summary}</Markdown>
            </div>
          </BlurFade>
        </div>
      </section>

      <section id="strengths">
        <div className="flex min-h-0 flex-col gap-y-6">
          <BlurFade delay={BLUR_FADE_DELAY * 5}>
            <h2 className="text-xl font-bold">{data.labels.strengths}</h2>
          </BlurFade>
          <div className="flex flex-col gap-4">
            {data.strengths.map((strength, index) => (
              <BlurFade
                key={strength.title}
                delay={BLUR_FADE_DELAY * 6 + index * 0.05}
              >
                <div className="border border-border rounded-xl p-5 flex flex-col gap-3 bg-background">
                  <div className="flex items-baseline gap-3">
                    <span className="text-sm font-mono text-muted-foreground">
                      {strength.number}
                    </span>
                    <h3 className="font-semibold">{strength.title}</h3>
                  </div>
                  {strength.tagline && (
                    <p className="text-sm font-medium">{strength.tagline}</p>
                  )}
                  <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
                    {strength.description}
                  </p>
                  {strength.points.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {strength.points.map((point) => (
                        <Badge
                          key={point}
                          variant="outline"
                          className="text-[11px] font-medium border border-border h-6 w-fit px-2"
                        >
                          {point}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      <section id="work">
        <div className="flex min-h-0 flex-col gap-y-6">
          <BlurFade delay={BLUR_FADE_DELAY * 7}>
            <h2 className="text-xl font-bold">{data.labels.work}</h2>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 8}>
            <WorkSection items={data.work} />
          </BlurFade>
        </div>
      </section>

      <section id="projects">
        <BlurFade delay={BLUR_FADE_DELAY * 9}>
          <ProjectsSection data={data} />
        </BlurFade>
      </section>

      {data.skills.length > 0 && (
        <section id="skills">
          <div className="flex min-h-0 flex-col gap-y-6">
            <BlurFade delay={BLUR_FADE_DELAY * 10}>
              <h2 className="text-xl font-bold">{data.labels.skills}</h2>
            </BlurFade>
            {data.skills.map((group, groupIndex) => (
              <BlurFade
                key={group.category}
                delay={BLUR_FADE_DELAY * 11 + groupIndex * 0.05}
              >
                <div className="flex flex-col gap-2">
                  <h3 className="text-sm font-semibold text-muted-foreground">
                    {group.category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <div
                        key={skill}
                        className="border bg-background border-border ring-2 ring-border/20 rounded-xl h-8 w-fit px-4 flex items-center"
                      >
                        <span className="text-foreground text-sm font-medium">
                          {skill}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </BlurFade>
            ))}
          </div>
        </section>
      )}

      <section id="education">
        <div className="flex min-h-0 flex-col gap-y-6">
          <BlurFade delay={BLUR_FADE_DELAY * 12}>
            <h2 className="text-xl font-bold">{data.labels.education}</h2>
          </BlurFade>
          <div className="flex flex-col gap-8">
            {data.education.map((education, index) => (
              <BlurFade
                key={education.school}
                delay={BLUR_FADE_DELAY * 13 + index * 0.05}
              >
                <div className="flex flex-col gap-3">
                  <Link
                    href={education.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-x-3 justify-between group"
                  >
                    <div className="flex items-center gap-x-3 flex-1 min-w-0">
                      {education.logoUrl ? (
                        <img
                          src={education.logoUrl}
                          alt={education.school}
                          className="size-8 md:size-10 p-1 border rounded-full shadow ring-2 ring-border overflow-hidden object-contain flex-none"
                        />
                      ) : (
                        <div className="size-8 md:size-10 border rounded-full shadow ring-2 ring-border bg-muted flex-none flex items-center justify-center">
                          <GraduationCap className="size-4 md:size-5 text-muted-foreground" aria-hidden />
                        </div>
                      )}
                      <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                        <div className="font-semibold leading-none flex items-center gap-2">
                          {education.school}
                          <ArrowUpRight
                            className="h-3.5 w-3.5 text-muted-foreground opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200"
                            aria-hidden
                          />
                        </div>
                        <div className="font-sans text-sm text-muted-foreground">
                          {[education.degree, education.location]
                            .filter(Boolean)
                            .join(" · ")}
                        </div>
                      </div>
                    </div>
                    {formatRange(education.start, education.end) && (
                      <div className="flex items-center gap-1 text-xs tabular-nums text-muted-foreground text-right flex-none">
                        <span>{formatRange(education.start, education.end)}</span>
                      </div>
                    )}
                  </Link>
                  {education.description && (
                    <p className="ml-11 md:ml-13 text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
                      {education.description}
                    </p>
                  )}
                </div>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      <section id="how-i-work">
        <div className="flex min-h-0 flex-col gap-y-6">
          <BlurFade delay={BLUR_FADE_DELAY * 14}>
            <div className="flex flex-col gap-1">
              <h2 className="text-xl font-bold">{data.labels.process}</h2>
              <p className="text-sm text-muted-foreground">
                {data.process.title}
              </p>
            </div>
          </BlurFade>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {data.process.steps.map((step, index) => (
              <BlurFade
                key={step.title}
                delay={BLUR_FADE_DELAY * 15 + index * 0.05}
                className="h-full"
              >
                <div className="h-full border border-border rounded-xl p-5 flex flex-col gap-2 bg-background">
                  <span className="text-sm font-mono text-muted-foreground">
                    {step.number}
                  </span>
                  <h3 className="font-semibold">{step.title}</h3>
                  {step.description && (
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  )}
                </div>
              </BlurFade>
            ))}
          </div>
          {data.process.intro && (
            <BlurFade delay={BLUR_FADE_DELAY * 16}>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {data.process.intro}
              </p>
            </BlurFade>
          )}
        </div>
      </section>

      <section id="contact">
        <BlurFade delay={BLUR_FADE_DELAY * 16}>
          <ContactSection data={data} />
        </BlurFade>
      </section>
    </main>
  );
}
