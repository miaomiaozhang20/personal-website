import { ArrowLeft } from "lucide-react";
import SocialOrbits from "@/components/SocialOrbits";
import ThemeBubbles from "@/components/ThemeBubbles";

// The experiment started on 13 September 2026 and has no end date yet, so the
// page works out how long it has been running each time it renders.
const START_DATE = new Date(2026, 8, 13);
const DAY_MS = 24 * 60 * 60 * 1000;
const AVERAGE_MONTH_DAYS = 30.44;
const NUMBER_WORDS = [
  "one",
  "two",
  "three",
  "four",
  "five",
  "six",
  "seven",
  "eight",
  "nine",
  "ten",
  "eleven",
  "twelve",
];

const spell = (n) => NUMBER_WORDS[n - 1] ?? String(n);

const elapsedSoFar = (now = new Date()) => {
  const days = Math.floor((now - START_DATE) / DAY_MS);
  if (days <= 1) return "a day";
  if (days < 14) return `${spell(days)} days`;
  if (days < 30) return `${spell(Math.round(days / 7))} weeks`;

  const months = days / AVERAGE_MONTH_DAYS;
  const nearest = Math.round(months);
  const unit = nearest === 1 ? "month" : "months";
  const drift = months - nearest;
  if (Math.abs(drift) < 0.08) return `${spell(nearest)} ${unit}`;
  return `${drift < 0 ? "almost" : "over"} ${spell(nearest)} ${unit}`;
};

const DumbPhone = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-8 p-6">
      <a
        href="#/"
        className="inline-flex items-center text-text-light hover:text-secondary transition-colors"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to home
      </a>

      <div className="space-y-3">
        <p className="text-sm font-medium uppercase tracking-wide text-secondary">
          Life Hacks: Mind, Attention, Practice
        </p>
        <h1 className="font-display text-4xl font-bold text-foreground leading-tight">
          Five Days on a Dumb Phone
        </h1>
      </div>

      <article className="space-y-8">
        <section>
          <p className="text-lg leading-relaxed text-text-light">
            A light digital detox, Fall 2026: I moved onto a Mudita Kompakt. I
            text, I call, I meditate. There is music, a notes app, and an alarm.
            It was supposed to be a five-day mini experiment.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-semibold text-foreground">
            Sustained concentration
          </h2>
          <p className="text-lg leading-relaxed text-text-light">
            I want to train my muscles (like the &ldquo;mind marathon&rdquo;) so
            I don&rsquo;t lose the energy of{" "}
            <span className="font-medium text-foreground">定</span> (I believe
            &ldquo;stillness&rdquo; might be the best translation). Many things
            compete for our attention and they all seem urgent at the time.
          </p>
          <p className="text-lg leading-relaxed text-text-light">
            I realized that I have started to drift away from the characteristic
            that I used to value the most — endurance. Long stretches of focused
            thought (as the{" "}
            <a
              href="https://drensin.medium.com/elephants-goldfish-and-the-new-golden-age-of-software-engineering-c33641a48874"
              target="_blank"
              rel="noopener noreferrer"
              className="text-secondary hover:underline"
            >
              elephants-and-goldfish Medium post
            </a>{" "}
            also pointed out) are becoming the scarcity in this digital age of
            AI. Craftsman spirit is becoming my new intellectual pursuit.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-semibold text-foreground">
            So much more time
          </h2>
          <p className="text-lg leading-relaxed text-text-light">
            I feel blocks of time arriving denser. Most of my evening walks are
            filled with lengthened sync calls.
          </p>
          <p className="text-lg leading-relaxed text-text-light">
            Luckily and expectedly, fewer chit chats during the day.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-semibold text-foreground">
            Noticing is learning
          </h2>
          <p className="text-lg leading-relaxed text-text-light">
            It honestly feels like getting out of a weekend-long vipassana.
            Sound, vision, smell, and touch all magnified. More of the state of
            staying present.
          </p>
        </section>

        <section className="space-y-5">
          <h2 className="font-display text-2xl font-semibold text-foreground">
            The sympathy group of 15
          </h2>

          <p className="text-lg leading-relaxed text-text-light">
            Robin Dunbar&rsquo;s layers give the losses a shape. Past the five
            people you&rsquo;d call at 3am (I never!) sits a group of about
            fifteen — the sympathy group, the people whose loss would genuinely
            wound you, and roughly the most a person can hold at that depth at
            once. Each layer outward is about three times the last, and gets
            correspondingly thinner.
          </p>

          <SocialOrbits />

          <p className="text-lg leading-relaxed text-text-light">
            Kiana Tipton&rsquo;s{" "}
            <a
              href="https://inconvenientyear.substack.com/p/we-met-once-why-am-i-invited-to-your"
              target="_blank"
              rel="noopener noreferrer"
              className="text-secondary hover:underline"
            >
              &ldquo;We Met Once — Why Am I Invited to Your Birthday
              Party?&rdquo;
            </a>{" "}
            puts the same arithmetic in the first person:{" "}
            <span className="italic">
              &ldquo;My phone knows thousands of people but my life only has
              room for maybe twenty.&rdquo;
            </span>{" "}
            Her argument is that frictionless invitations spend a finite
            capacity on the outer layers.
          </p>

          <ThemeBubbles />
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-semibold text-foreground">
            How long this lasts
          </h2>
          <p className="text-lg leading-relaxed text-text-light">
            It was meant to be five days. It has been {elapsedSoFar()} now since
            I started on September 13, and I still haven&rsquo;t decided to shift
            back to my smartphone. Probably until my grandma on the other side of
            the world, who lives in WeChat these days, really can&rsquo;t stand my
            constant unavailability and delayed replies.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-semibold text-foreground">
            Next phase, maybe
          </h2>
          <p className="text-lg leading-relaxed text-text-light">
            Someone suggested a black-and-white screen and a deliberately slow
            internet (2G speeds) as the next way to hack a digital life. Worth
            trying eventually. For now I am just indulging myself in this new
            modality.
          </p>
        </section>
      </article>
    </div>
  );
};

export default DumbPhone;
