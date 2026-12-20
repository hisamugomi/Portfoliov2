import Link from "next/link";
import { FlickeringGrid } from "@/components/magicui/flickering-grid";
import { Icons } from "@/components/icons";
import type { ResumeData } from "@/data/types";

export default function ContactSection({ data }: { data: ResumeData }) {
  const links = [
    ...Object.values(data.contact.social)
      .filter((social) => social.url)
      .map((social) => ({ name: social.name, href: social.url, Icon: social.icon })),
    ...(data.contact.email
      ? [{ name: data.labels.email, href: `mailto:${data.contact.email}`, Icon: Icons.email }]
      : []),
  ];

  return (
    <div className="border rounded-xl p-10 relative">
      <div className="absolute -top-4 border bg-primary z-10 rounded-xl px-4 py-1 left-1/2 -translate-x-1/2">
        <span className="text-background text-sm font-medium">{data.labels.contactPill}</span>
      </div>
      <div className="absolute inset-0 top-0 left-0 right-0 h-1/2 rounded-xl overflow-hidden">
        <FlickeringGrid
          className="h-full w-full"
          squareSize={2}
          gridGap={2}
          style={{
            maskImage: "linear-gradient(to bottom, black, transparent)",
            WebkitMaskImage: "linear-gradient(to bottom, black, transparent)",
          }}
        />
      </div>
      <div className="relative flex flex-col items-center gap-4 text-center">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
          {data.labels.contactTitle}
        </h2>
        <p className="mx-auto max-w-lg text-muted-foreground text-balance">
          {data.contact.message}
        </p>
        {links.length > 0 && (
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            {links.map(({ name, href, Icon }) => (
              <Link
                key={name}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-background px-4 h-9 text-sm font-medium hover:bg-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Icon className="size-4" />
                {name}
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
