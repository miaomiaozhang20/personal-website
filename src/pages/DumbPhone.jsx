import { ArrowLeft } from "lucide-react";
import SocialOrbits from "@/components/SocialOrbits";
import ThemeBubbles from "@/components/ThemeBubbles";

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

        {/* All images sit in matching 9:16 frames (one row on desktop, 2x2 on
            phones); the white home screen is letterboxed on white so it reads
            as one screen, and the 3:4 tree photos are center-cropped */}
        <figure className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-md md:max-w-none">
          <div className="aspect-[9/16] flex items-center overflow-hidden rounded-xl border border-border bg-white">
            <img
              src={`${import.meta.env.BASE_URL}dumb-phone-home.png`}
              alt="The Mudita Kompakt home screen: a clock, the date, and Phone, SMS, and Apps buttons"
              className="w-full h-auto"
            />
          </div>
          <img
            src={`${import.meta.env.BASE_URL}dumb-phone-weather.jpg`}
            alt="The Mudita Kompakt held up over a rainy brick path, showing the Boston weather"
            className="aspect-[9/16] w-full rounded-xl object-cover"
          />
          <img
            src={`${import.meta.env.BASE_URL}dumb-phone-red-tree.jpg`}
            alt="Looking up through a tree with bright red autumn leaves, a brick building behind it"
            className="aspect-[9/16] w-full rounded-xl object-cover"
          />
          <img
            src={`${import.meta.env.BASE_URL}dumb-phone-yellow-tree.jpg`}
            alt="Golden autumn branches lit by low sun against a clear blue sky"
            className="aspect-[9/16] w-full rounded-xl object-cover"
          />
        </figure>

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
            How long this lasted
          </h2>
          <p className="text-lg leading-relaxed text-text-light">
            It was meant to be five days. It ended up running for almost three
            months, from September 13 until December 1, when I came back to
            Asia.
          </p>
          <p className="text-lg leading-relaxed text-text-light">
            My reflection: I&rsquo;ve developed some sort of insulation against
            attention-grabbing algorithms and super apps, so shifting back to a
            smartphone still kinda gives me the ability to focus on what I
            should. My grandma has also stopped yelling at my unavailability&hellip;
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-semibold text-foreground">
            Next phase, maybe
          </h2>
          <p className="text-lg leading-relaxed text-text-light">
            Someone suggested a black-and-white screen and a deliberately slow
            internet (2G speeds) as the next way to hack a digital life. Worth
            trying eventually. For now, I&rsquo;ve been constantly contemplating
            a switchback experiment with my dumb phone&hellip;
          </p>
        </section>
      </article>
    </div>
  );
};

export default DumbPhone;
