import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { GoodpodsBadge } from "@/components/ui/GoodpodsBadge";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { PodcastSchema } from "@/components/SchemaOrg";
import PodcastSearch from "@/components/podcast/PodcastSearch";
import { PodcastRabbitHole } from "@/components/podcast/PodcastRabbitHole";
import { EPISODES } from "@/data/episodes";

export const metadata: Metadata = {
  title: { absolute: "Podcast — Nola Simon | Everyday Futurism" },
  description:
    "Hope + Possibilities is a podcast about everyday noticing — trust, leadership, and the future of work. Hosted by strategic futurist Nola Simon. Top 10 Leadership Indie on Goodpods. Episode transcripts published in full.",
  alternates: {
    canonical: "https://nolasimon.com/podcast",
  },
};

export default function PodcastPage() {
  const guestCount = EPISODES.filter((e) => e.type === "guest").length;
  const soloCount = EPISODES.filter((e) => e.type === "solo").length;

  return (
    <main>
      <PodcastSchema />
      {/* ── Show Header ── */}
      <SectionWrapper className="bg-cream py-12 lg:py-24 animate-hero-in">
        <div className="max-w-3xl">
          <Eyebrow>PODCAST</Eyebrow>

          <h1
            className="font-sans font-normal text-navy mt-4"
            style={{ fontSize: "clamp(26px, 5vw, 40px)" }}
          >
            Hope + Possibilities
          </h1>

          <p className="mt-2 text-lg font-mono text-text-muted">
            Trust + Foresight for Leaders
          </p>

          <div className="mt-6 space-y-5 text-[15px] leading-relaxed text-text-secondary max-w-2xl">
            <p>Made in Canada.</p>
            <p>
              Pass your phone&nbsp;&mdash; unlocked&nbsp;&mdash; to the person
              sitting next to you. Not to a close friend. To a colleague. A
              neighbour. Someone you&rsquo;d describe as trustworthy but have
              never actually tested.
            </p>
            <p>Watch what happens in your body before you hand it over.</p>
            <p>
              That hesitation? That&rsquo;s not paranoia. That&rsquo;s you
              running a real-time audit of every assumption you hold about trust,
              privacy, identity, and risk&nbsp;&mdash; in under a second,
              without a framework, without a consultant, without a strategic
              plan.
            </p>
            <p>
              You already know how to read signals. You do it constantly. You
              just haven&rsquo;t been taught to trust what you notice.
            </p>
            <p>That&rsquo;s what this podcast is about.</p>
            <p>
              I&rsquo;m Nola Simon&nbsp;&mdash; strategic futurist, keynote
              speaker, and LinkedIn Top Voice (2024 &amp; 2025). I&rsquo;m not
              here to make sweeping predictions about the future. I&rsquo;m here
              to help you see what&rsquo;s already forming&nbsp;&mdash; in the
              moments that feel ordinary, the assumptions that feel obvious, the
              decisions that feel routine right up until they don&rsquo;t.
            </p>
            <p>
              Blockbuster had the data. Kodak invented the digital camera and
              couldn&rsquo;t walk away from the legacy of print. They
              didn&rsquo;t lack information. They lacked the discipline to
              question what they already believed&nbsp;&mdash; before it became
              load-bearing.
            </p>
            <p>
              That discipline isn&rsquo;t reserved for crisis. It lives in
              everyday noticing.
            </p>
            <p>
              The unlocked phone. The meeting nobody challenged. The strategy
              that felt obvious. The trust that formed&nbsp;&mdash; or
              fractured&nbsp;&mdash; in a moment nobody marked as significant.
            </p>
            <p>This show is that noticing, practiced out loud.</p>
            <p className="text-[13px] text-text-muted">
              Featured in Maclean&rsquo;s, CBC, and CTV News. Top 10 Leadership
              Indie on Goodpods.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button
              href="https://podcasts.apple.com/us/podcast/id1602822494?mt=2&ls=1"
              variant="primary"
              external
            >
              Apple Podcasts
            </Button>
            <Button
              href="https://open.spotify.com/show/60q8ajURZVn2nS9f4meeq7"
              variant="secondary"
              external
            >
              Spotify
            </Button>
            <Button
              href="https://goodpods.com/podcasts/hope-possibilities-trust-leadership-strategic-foresight-198061"
              variant="secondary"
              external
            >
              Goodpods
            </Button>
          </div>

          <p className="mt-6 text-[11px] font-sans font-bold tracking-[0.2em] uppercase text-text-muted">
            Made in Canada&nbsp;&middot;&nbsp;{EPISODES.length} Episodes&nbsp;&middot;&nbsp;{guestCount} Guest&nbsp;&middot;&nbsp;{soloCount} Solo
          </p>

          <GoodpodsBadge variant="compact" className="mt-5" includePodcastOnly />

          <a
            href="https://www.listennotes.com/podcasts/hope-possibilties-a-love-letter-to-the-nHWeA2OGmD-/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block"
            title="Hope + Possibilities | Trust + Foresight for Leaders | Listen Notes"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              loading="lazy"
              src="https://cdn-images-2.listennotes.com/images/podcasts/nHWeA2OGmD-/badge/"
              alt="Hope + Possibilities | Trust + Foresight for Leaders | Listen Notes"
              style={{ height: "120px", maxWidth: "100%" }}
            />
          </a>
        </div>
      </SectionWrapper>

      {/* ── Living Lab ── */}
      <SectionWrapper className="bg-surface py-10 lg:py-16">
        <div className="max-w-3xl">
          <Eyebrow>LIVING LAB</Eyebrow>

          <h2
            className="mt-4 font-sans font-semibold text-navy"
            style={{ fontSize: "clamp(20px, 4vw, 28px)" }}
          >
            AI: Now exploring
          </h2>

          <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-text-secondary max-w-2xl">
            <p>
              An AI hiring tool undersold my capability. The CEO
              wouldn&rsquo;t talk to me. So I started pulling the
              thread&nbsp;&mdash; how these systems actually work, who they
              work against, and what we&rsquo;re assuming about them before
              we&rsquo;ve checked.
            </p>
            <p>
              That question led through hiring bias with Todd Raphael at
              Eightfold AI, accent recognition and neurodivergence with
              Sweta Regmi, algorithmic accountability with Hilke Schellmann,
              and the moment I searched a guest on ChatGPT live on air and
              realized what AI does to personal branding.
            </p>
            <p>
              Five years of episodes. One thread. This is the
              Assumption-Ground Audit applied to the technology
              everyone&rsquo;s adopting&nbsp;&mdash; asking whether it&rsquo;s
              the future we want before it becomes the only future we can
              build.
            </p>
          </div>

          <PodcastRabbitHole />

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a
              href="https://open.spotify.com/playlist/4mqS3zlIFsygE9eKEaRLAq"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block font-mono text-[13px] tracking-[0.05em] text-white bg-navy px-5 py-2.5 rounded-[--radius-button] hover:bg-navy/90 transition-colors"
            >
              Listen to the AI playlist on Spotify &rarr;
            </a>
            <span className="font-mono text-[12px] tracking-[0.05em] text-text-muted">
              Find the rabbit hole above for the five-year arc
            </span>
          </div>

          {/* Made in Canada Living Lab */}
          <div className="mt-12 pt-10 border-t border-border-medium">
            <h2
              className="font-sans font-semibold text-navy"
              style={{ fontSize: "clamp(20px, 4vw, 28px)" }}
            >
              Made in Canada: Now exploring
            </h2>

            <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-text-secondary max-w-2xl">
              <p>
                I went back through the archive and realized my back catalogue
                was also telling the story of entrepreneurship in Canada, as
                people actually live it. Twenty-six Canadian guests.
                Twenty-four of them built their own work.
              </p>
              <p>
                That thread runs from Ingrid Deon building an award-winning
                agency in Yarmouth, Nova Scotia, to Amanda Lewis editing
                legacy-creating books from a tiny island off the coast of British
                Columbia, to Amanda Cupido naming what&rsquo;s
                missing in Canadian podcasting. Ten of those guests wrote the
                books we talked about. Some built here. Some took their work
                across the border.
              </p>
              <p>
                The choices we made in the past might not be the choices that
                fuel sovereignty. Nobody chose wrong. The platforms we build
                on, how we scale, whether our expertise travels, where our
                ideas live, where we build: each choice made sense with what we
                knew then.
              </p>
              <p>
                Same archive. A second thread. This is the Assumption-Ground
                Audit applied to building work in Canada, asking which of those
                choices still hold, what they tell us about where work is
                going, and whose experience isn&rsquo;t in the archive yet.
              </p>
              <p>
                I&rsquo;m re-releasing these conversations as a series.
                Listening back, my guests named things most people saw later:
                AI making confident mistakes about real people, hiring
                algorithms no one was auditing, return-to-office mandates built
                on distrust, monitoring that keeps people glued to their
                screens, and commitments that disappeared with the first round
                of layoffs.
              </p>
              <p>
                The thread running through all of it is trust: who we trust
                with our work, our data and our story, and how much we trust
                ourselves. Every Canadian guest in this archive bet on
                themselves, whether that meant starting a business, moving
                home, building from a small town, or rethinking what
                independent work could look like in Canada. As the geopolitical
                ground under Canadian work shifts, adapting means questioning
                old assumptions, knowing what we can rely on, and trusting
                ourselves enough to build from where we are.
              </p>
            </div>

            <div className="mt-8">
              <a
                href="https://open.spotify.com/playlist/1gVGCKspREft4Dk4Hl2AAc"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block font-mono text-[13px] tracking-[0.05em] text-white bg-navy px-5 py-2.5 rounded-[--radius-button] hover:bg-navy/90 transition-colors"
              >
                Listen to the Made in Canada playlist on Spotify &rarr;
              </a>
            </div>

            <div className="mt-8 max-w-2xl border-l-4 border-[#EC4197] pl-5">
              <p className="font-mono text-[12px] tracking-[0.08em] uppercase text-[#EC4197]">
                Everyday futurism practice
              </p>
              <p className="mt-2 text-[15px] leading-relaxed text-text-secondary">
                Want to go deeper? The listening guide is a fillable PDF for
                practising discernment as you listen: what feels like history,
                what still feels current, what&rsquo;s worth carrying forward,
                and the best question each episode asks or makes you ask.
              </p>
              <a
                href="/made-in-canada-listening-guide.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block font-mono text-[13px] tracking-[0.05em] text-white bg-[#EC4197] px-5 py-2.5 rounded-[--radius-button] hover:opacity-90 transition-opacity"
              >
                Download the listening guide (PDF) &rarr;
              </a>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-border-medium">
            <p className="text-[14px] leading-relaxed text-text-secondary max-w-xl">
              Some episodes have been revisited through the Assumption-Ground
              Audit &mdash; reading back through the conversations to find the
              assumptions that were operating before the methodology had a name.
            </p>
            <Link
              href="/living-lab"
              className="mt-3 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-pink hover:text-pink/80 transition-colors"
            >
              See the Living Lab <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>
      </SectionWrapper>

      {/* ── Episode Archive ── */}
      <SectionWrapper className="bg-cream py-12 lg:py-24">
        <PodcastSearch />
      </SectionWrapper>

      {/* ── Transcript Archive ── */}
      <SectionWrapper className="bg-surface py-10 lg:py-16">
        <div className="max-w-3xl">
          <Eyebrow>TRANSCRIPT ARCHIVE</Eyebrow>
          <h2
            className="mt-4 font-sans font-semibold text-navy"
            style={{ fontSize: "clamp(20px, 4vw, 28px)" }}
          >
            Every episode, on the record
          </h2>
          <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-text-secondary max-w-2xl">
            <p>
              Episodes are being published here in full&nbsp;&mdash; complete
              transcript, a summary, and the key questions each conversation
              answers, with original air dates intact. The record stays whole,
              early episodes included, so you can read how the thinking moved.
            </p>
          </div>
          <div className="mt-6">
            <Button href="/podcast/archive" variant="secondary">
              Read the Transcript Archive →
            </Button>
          </div>
        </div>
      </SectionWrapper>

      {/* ── Bridge Section ── */}
      <SectionWrapper className="bg-surface py-10 lg:py-16">
        <div className="max-w-3xl">
          <p className="text-[15px] leading-relaxed text-text-secondary">
            The thinking from this show lives beyond the episodes&nbsp;&mdash;
            in essays that go deeper, a trust signal quiz that challenges what
            you think you already know, and the Everyday Futurism newsletter.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Button href="/blog" variant="secondary">
              Read the Essays →
            </Button>
            <Button href="/trust-signal-quiz.html" variant="secondary">
              Take the Trust Signal Quiz →
            </Button>
          </div>
        </div>
      </SectionWrapper>

      {/* ── Reading List Lead Magnet ── */}
      <SectionWrapper className="bg-[#b52e71] py-12 lg:py-20">
        <div className="max-w-3xl">
          <p className="text-[11px] font-sans font-bold tracking-[0.2em] uppercase text-white/60 mb-3">
            Free Resource
          </p>
          <h2
            className="font-sans font-semibold text-white"
            style={{ fontSize: "clamp(22px, 4vw, 34px)", lineHeight: 1.15 }}
          >
            32 books.<br />28 conversations.
          </h2>
          <p className="mt-4 text-white/85 text-[15px] leading-relaxed max-w-xl">
            Every book on this list has a full episode behind it&nbsp;&mdash;
            the conversation that shaped the recommendation, the ideas that
            didn&rsquo;t fit in a summary, the frameworks you can actually use.
            Real ideas, real tools, real talk.
          </p>
          <p className="mt-3 text-white/55 text-[13px] font-mono leading-relaxed">
            Nikolas Badminton&nbsp;&middot; Lisa Bragg&nbsp;&middot; Amanda
            Cupido&nbsp;&middot; Karen Eber&nbsp;&middot; John
            Espirian&nbsp;&middot; Karen Ferris&nbsp;&middot; Jeppe
            Hansgaard&nbsp;&middot; Ludmila Praslova&nbsp;&middot; Hilke
            Schellmann&nbsp;&middot; Tamsen Webster&nbsp;&middot; and more
          </p>
          <div className="mt-8">
            <a
              href="/book-list.html"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-white text-[#b52e71] font-sans font-semibold text-[14px] px-6 py-3 rounded-[--radius-button] hover:bg-cream transition-colors"
            >
              Get the Reading List →
            </a>
          </div>
        </div>
      </SectionWrapper>

      {/* ── Reviews & Shares CTA ── */}
      <SectionWrapper className="bg-surface py-10 lg:py-20">
        <div className="max-w-3xl">
          <h2 className="text-2xl font-semibold text-navy">
            If this show has made you think differently, help it find more
            people.
          </h2>

          <p className="mt-4 text-[15px] leading-relaxed text-text-secondary">
            A review on Apple Podcasts or a share with someone who needs to hear
            this&nbsp;&mdash; that&rsquo;s how the conversation grows. It takes
            30&nbsp;seconds and it matters more than you think.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button
              href="https://podcasts.apple.com/us/podcast/id1602822494?mt=2&ls=1"
              variant="primary"
              external
            >
              Leave a Review on Apple Podcasts
            </Button>
            <Button
              href="https://open.spotify.com/show/60q8ajURZVn2nS9f4meeq7"
              variant="secondary"
              external
            >
              Share on Spotify
            </Button>
          </div>
        </div>
      </SectionWrapper>
    </main>
  );
}
