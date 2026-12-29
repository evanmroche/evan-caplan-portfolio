import { ArrowUpRight } from "lucide-react";

type Props = {
  handle: string;
  caption: string;
};

export function InstagramFeed({ handle, caption }: Props) {
  const profileUrl = `https://www.instagram.com/${handle}/`;

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
      <div>
        <p className="max-w-sm leading-relaxed text-muted-foreground">{caption}</p>
        <a
          href={profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-1.5 rounded-sm text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
        >
          @{handle}
          <ArrowUpRight className="size-4" aria-hidden />
          <span className="sr-only">on Instagram (opens in a new tab)</span>
        </a>
      </div>

      <div className="@container lg:col-span-2">
        {/* Instagram's own profile embed: it always shows the 6 newest posts.
            Its height is two rows of square, third-width tiles plus a header
            and footer, which Instagram makes taller above 480px. */}
        <iframe
          src={`${profileUrl}embed/`}
          title={`Latest Instagram posts from @${handle}`}
          loading="lazy"
          className="block h-[calc(66.667cqw+12.5rem)] w-full rounded-sm bg-card/40 @min-[481px]:h-[calc(66.667cqw+14rem)]"
        />
      </div>
    </div>
  );
}
