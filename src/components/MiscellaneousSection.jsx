import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Languages, Smartphone } from "lucide-react";

// A cartoon durian: a spiky husk on an ellipse, sized to sit on a line of text.
const DURIAN_HUSK =
  "M 12.0 3.5 L 13.3 6.3 L 15.6 4.1 L 15.8 7.1 L 18.7 5.7 L 17.8 8.6 L 21.1 8.2 L 19.1 10.7 L 22.3 11.4 L 19.6 13.0 L 22.3 14.6 L 19.1 15.3 L 21.1 17.8 L 17.8 17.4 L 18.7 20.3 L 15.8 18.9 L 15.6 21.9 L 13.3 19.7 L 12.0 22.5 L 10.7 19.7 L 8.4 21.9 L 8.2 18.9 L 5.3 20.3 L 6.2 17.4 L 2.9 17.8 L 4.9 15.3 L 1.7 14.6 L 4.4 13.0 L 1.7 11.4 L 4.9 10.7 L 2.9 8.3 L 6.2 8.6 L 5.3 5.7 L 8.2 7.1 L 8.4 4.1 L 10.7 6.3 Z";

const Durian = () => (
  <svg
    viewBox="0 0 24 26"
    role="img"
    aria-label="durian"
    className="inline-block h-[1.15em] w-[1.15em] align-[-0.2em]"
  >
    <path d={DURIAN_HUSK} fill="#7d8c46" stroke="#5c6733" strokeWidth="0.8" strokeLinejoin="round" />
    <path d="M12 3.5 C 11.6 2.2, 11.4 1.4, 12.9 0.9" fill="none" stroke="#6b5636" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

const MiscellaneousSection = () => {
  const yearlyCommitments = [
    {
      year: "G1",
      commitment: "WSET level 2 with Distinction",
    },
    {
      year: "G2",
      commitment: (
        <span>
          Registered Yoga Teacher Training 200 Hours with{" "}
          <a
            href="https://downunderyoga.com/200-hour-boston-yoga-teacher-training"
            target="_blank"
            rel="noopener noreferrer"
            className="text-secondary hover:underline"
          >
            Down Under School of Yoga
          </a>
        </span>
      ),
    },
    {
      year: "G3",
      commitment: (
        <span>
          Teaching yoga at{" "}
          <a
            href="https://mather.harvard.edu/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-secondary hover:underline"
          >
            Mather House
          </a>
          {" "}as a non-resident tutor, and later (continue as of today) at the
          HBS Shad Gym
        </span>
      ),
    },
    {
      year: "G4",
      commitment: (
        <span>
          Meditation practice with{" "}
          <a
            href="https://www.amffxianshu.org/?page_id=13271"
            target="_blank"
            rel="noopener noreferrer"
            className="text-secondary hover:underline"
          >
            Venerable Master Xianshu
          </a>
          {" "}at the{" "}
          <a
            href="https://www.amffcambridge.org/about-us"
            target="_blank"
            rel="noopener noreferrer"
            className="text-secondary hover:underline"
          >
            Art of the Mindfulness Foundation
          </a>
        </span>
      ),
    },
    {
      year: "G5",
      commitment: "First marathon or triathlon (to-be-realized)",
    },
  ];

  const ideaSwarms = [
    {
      title: "AI and Meta-Evals",
      tagline:
        "When intelligence turns ambient, what gets priced is provenance and presence",
      paragraphs: [
        <>
          Most models of AI and work run on capability-based advantage: which
          side performs the task better.{" "}
          <a
            href="https://arxiv.org/abs/2611.05417"
            target="_blank"
            rel="noopener noreferrer"
            className="text-secondary hover:underline"
          >
            Organizing Intelligence
          </a>{" "}
          (Imas, Koh and Legg) is a careful version of that logic &mdash; teams
          of complementary humans (&ldquo;mosaic intelligence&rdquo;) can
          out-produce a more capable AI until coordination &#x233;* (how much an
          extra colleague adds rather than costs) improves enough to break the
          Coasean ceiling on firm size. What tends to go unexamined there is the
          elasticity of substitution &sigma; (how readily one input swaps in for
          another). Much of this work quietly sets it high, treating human and
          machine as near-perfect substitutes once capability is matched, so the
          only live question is cost per unit. Evaluation and verification may
          be the opposite case: if judging an output well takes context the
          model does not have, the two are complements, &sigma; sits near zero,
          and sharper AI raises the return to human evaluation rather than
          erasing it.
        </>,
        <>
          All of that is still capability. Separately, I suspect the capability
          framing itself stops binding once general intelligence becomes
          abundant and ambient, essentially an unpriced externality. What gets
          priced instead is preference: provenance and presence. Craftsmanship,
          teaching, care &mdash; the cases where human involvement is the value
          rather than the method.
        </>,
        <>
          <a
            href="https://www.nber.org/papers/w34910"
            target="_blank"
            rel="noopener noreferrer"
            className="text-secondary hover:underline"
          >
            Knowledge collapse
          </a>{" "}
          (Acemoglu, Kong and Ozdaglar) leans on that same high-elasticity
          assumption from the other side: private learning and AI precision
          &tau;&#x2090; simply add up, so sharper AI always dulls the incentive
          to learn. Effort stops, and the thin public signal it leaks &mdash;
          the only thing feeding the shared stock X &mdash; stops with it,
          leaving excellent personal advice resting on a commons nobody
          replenishes. Together these make me predict a finer segmentation of
          the market, down toward dyads of one provider and one client, which is
          de-platformization of production. But trust has to re-platformize
          somewhere, so I would expect intermediaries to intensify instead:
          provenance certifiers, verify-you-are-human businesses,
          meta-evaluations of the evaluators. That last one sits close to what I
          already study.
        </>,
      ],
    },
    {
      title: "Marketing of Science",
      tagline: "There is a Science of Science, but the marketing of it might just be as important!",
      paragraphs: [
        "Research has studied the Science of Science extensively: how discoveries get produced, funded, and cited. It has studied the marketing of science far less. I suspect storytelling and narrative are not just packaging but a crucial part of the scientific process itself. \u201cSelling\u201d to an audience \u2014 and which audience \u2014 shapes what gets framed as a problem, what counts as a \u201cgood\u201d question, and why it matters. It genuinely helps the researchers and the innovators themselves to decide what to work on. This also relates to the customer question every entrepreneur faces: who are you selling to? Impact is multi-faceted and reaches well beyond scholarly citations, which makes the choice of audience a real strategic decision and sampling matters too.",
      ],
    },
    {
      title: "Do I become more (dis)similar to my advisor?",
      tagline: "How advisors' personalities shape the scholars their students become",
      paragraphs: [
        "How much of a scholar is inherited? I want to trace how PhD advisors' personalities and styles shape their candidates, with heterogeneity across fields and attention to the extreme cases at both tails. Outcomes to measure: the academia-versus-industry choice, the style of the papers students go on to write, and the most interesting part, the mentoring style they adopt once they become advisors themselves.",
        "A related question one career stage later: how wide do junior faculty explore, and how soon do they converge? Junior faculty starting out are working out what they want and need in a research portfolio. Do they run something like a sampling process, the way entrepreneurs find customers and validate their market? My hunch is that many under-explore the problem space and converge to a \u201cscholarly identity\u201d too soon, which limits the upside potential of their impact (again, not necessarily as measured by citations).",
      ],
      note:
        "I plan to run LLM-led interviews to scale up data points collection, but I will head down to do a few interviews myself first to understand if this is a \u201cgood\u201d question worthy of studying!",
    },
  ];

  const parkedProjects = [
    {
      title: "From Pilot Plots to Platform Posts: Knowledge Architectures in the Nascent Durian Industry",
      tagline: "Entrepreneurial co-opetition among local government, university scientists, and farmers",
      blurb: (
        <span>
          Hainan, China&rsquo;s southernmost province, positions itself for
          locally-grown durians as the experimentation ground for{" "}
          <a
            href="https://www.bbc.com/news/articles/cz7ndzw28v4o"
            target="_blank"
            rel="noopener noreferrer"
            className="text-secondary hover:underline"
          >
            the emergence of the nascent industry
          </a>
          . Durian <Durian /> is a tropical,
          highly-profitable crop that has never been ecologically viable, but
          climate change has moved the durian latitude upward to mainland China.
          The project traces the co-opetition among entrepreneurs, orchestration
          with local government and university agronomists, as well as contract
          negotiation with smallholder farmers for land, workshop trainings, and
          tacit know-how. The macro backdrop is climate adaptation. The entrepreneurial
          entry decision is made under unknown market potential, climate risk,
          and no settled view of the optimal &ldquo;technology bundle.&rdquo;
        </span>
      ),
      status: "Fieldwork notes",
    },
  ];

  return (
    <div className="space-y-12">
      {/* Yearly Commitments Section */}
      <div className="space-y-4">
        <h2 className="font-display text-2xl font-semibold text-foreground">
          Life Portfolio Diversification
        </h2>
        <p className="text-text-light leading-relaxed italic">
          I commit to something "random" per year orthogonal to my professional passion.
        </p>
        <div className="space-y-4">
          {yearlyCommitments.map((item, index) => (
            <div key={index} className="border-l-2 border-primary/30 pl-4 py-2">
              <div className="flex items-baseline space-x-3">
                <span className="font-semibold text-primary text-sm">{item.year}</span>
                <p className="text-text-light">{item.commitment}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-primary/20"></div>

      {/* Idea Swarms Section */}
      <div className="space-y-4">
        <h2 className="font-display text-2xl font-semibold text-foreground">
          Idea Swarms
        </h2>
        <p className="text-text-light leading-relaxed italic">
          Half-formed ideas still buzzing around&hellip;
        </p>
        <Accordion type="single" collapsible className="w-full">
          {ideaSwarms.map((idea, index) => (
            <AccordionItem key={index} value={`idea-${index}`}>
              <AccordionTrigger className="text-left hover:no-underline">
                <div className="flex flex-col items-start">
                  <span className="font-medium text-foreground">{idea.title}</span>
                  <span className="text-sm text-secondary">{idea.tagline}</span>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-3 pt-2">
                  {idea.paragraphs.map((paragraph, paragraphIndex) => (
                    <p key={paragraphIndex} className="text-text-light leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                  {idea.note && (
                    <p className="text-text-light leading-relaxed italic">{idea.note}</p>
                  )}
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <p className="text-text-light italic">&hellip; and a lot more!</p>
      </div>

      {/* Divider */}
      <div className="border-t border-primary/20"></div>

      {/* "Parked" Project Section */}
      <div className="space-y-4">
        <h2 className="font-display text-2xl font-semibold text-foreground">
          &ldquo;Parked&rdquo; Project
        </h2>
        <div className="space-y-4">
          {parkedProjects.map((project, index) => (
            <div key={index} className="border-l-2 border-primary/30 pl-4 py-2 space-y-1">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-semibold text-foreground">{project.title}</h3>
                <span className="text-xs text-text-light italic whitespace-nowrap">
                  {project.status}
                </span>
              </div>
              <p className="text-sm text-secondary">{project.tagline}</p>
              <p className="text-text-light leading-relaxed">{project.blurb}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-primary/20"></div>

      {/* Why I Teach Section */}
      <div className="space-y-4">
        <h2 className="font-display text-2xl font-semibold text-foreground">
          Why I Teach
        </h2>
        <p className="text-text-light leading-relaxed">
          <span className="font-medium italic">教学相长</span> (jiào xué xiāng zhǎng) — "Teaching and learning promote each other."
          This ancient Chinese wisdom captures my belief that the act of teaching deepens one's own understanding.
          When we explain ideas to others, we discover gaps in our knowledge and forge new connections.
          Teaching has never been a transfer of information nor the purpose of education, but creating
          the incentive to learn how to learn. It&rsquo;s rather a mutual journey of growth among the
          community members, teachers and students, peers and friends, mentors and colleagues.
        </p>

        {/* Course Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          {/* Course Card - EC970 */}
          <a
            href="https://subsequent-germanium-5af.notion.site/EC970-Economics-of-Innovation-with-Generative-AI-b8e6e85d47d04883991e16993feee735"
            target="_blank"
            rel="noopener noreferrer"
            className="block group"
          >
            <div className="border border-transparent rounded-lg overflow-hidden hover:border-secondary transition-all hover:shadow-lg h-full">
              <div className="aspect-video overflow-hidden">
                <img
                  src={`${import.meta.env.BASE_URL}course-preview.webp`}
                  alt="EC970 Course Preview"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="p-4 space-y-2">
                <h3 className="font-semibold text-foreground group-hover:text-secondary transition-colors">
                  EC970: Economics of Innovation with Generative AI
                </h3>
                <p className="text-sm text-text-light">
                  The first undergraduate tutorial for economics major Harvard College students on Generative AI
                </p>
              </div>
            </div>
          </a>

          {/* Summer Lecture - Future of Work */}
          <a
            href="https://www.dropbox.com/scl/fi/a170sfepnqsoh9d2g7kq6/Raj_FoW_Miaomiao_GenAI_062325.pdf?rlkey=wumqgzykpufnlpmv7n7nlbv9i&st=wdjcngjp&dl=0"
            target="_blank"
            rel="noopener noreferrer"
            className="block group"
          >
            <div className="border border-transparent rounded-lg overflow-hidden hover:border-secondary transition-all hover:shadow-lg h-full">
              <div className="aspect-video overflow-hidden bg-black">
                <img
                  src={`${import.meta.env.BASE_URL}ai-value-chain.png`}
                  alt="AI Value Chain"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="p-4 space-y-2">
                <h3 className="font-semibold text-foreground group-hover:text-secondary transition-colors">
                  Future of Work and Jobs — Organizational Perspective
                </h3>
                <p className="text-sm text-text-light">
                  Summer lecture on Generative AI
                </p>
                <p className="text-xs text-text-light italic">
                  Grateful to Professor Prithwiraj (Raj) Choudhury for inviting me to lead this lecture, and to Professor Andy Wu and Professor Léonard Boussioux for generously sharing their course materials. All errors remain my own.
                </p>
              </div>
            </div>
          </a>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-primary/20"></div>

      {/* Life Hacks Section */}
      <div className="space-y-4">
        <h2 className="font-display text-2xl font-semibold text-foreground">
          Life Hacks: Mind, Attention, Practice
        </h2>
        <p className="text-lg leading-relaxed text-text-light">
          There are only two kinds of things in this world: good things, and
          things that somehow turn out good, though we never quite know how.
          (Or maybe it&rsquo;s a firm belief that &ldquo;I&rdquo; can make
          anything turn out &ldquo;better.&rdquo;) Or maybe, little by little,
          we&rsquo;ve stopped deciding what is good and what is bad. We accept
          things as they are and let ourselves feel the joy, pain, excitement
          and distress they bring. Let go of having to define and label
          everything, and just feel what&rsquo;s here. We only live right now,
          at this moment in time.
        </p>

        {/* Stubs stacked as stickers, same shape as the boarding-pass stub on
            the industry-research note */}
        <div className="flex flex-col items-start gap-3">
          <a
            href="#/dumb-phone-2026"
            className="group inline-flex items-stretch rounded-lg bg-accent/60 hover:bg-accent transition-colors"
          >
            <span className="flex items-center px-4 border-r-2 border-dashed border-primary/30">
              <Smartphone className="w-5 h-5 text-secondary group-hover:-rotate-6 transition-transform" />
            </span>
            <span className="px-4 py-3">
              <span className="block text-[11px] uppercase tracking-[0.15em] text-primary/60">
                Experiment
              </span>
              <span className="block font-display text-foreground group-hover:text-secondary transition-colors">
                Five Days on a Dumb Phone &rarr;
              </span>
            </span>
          </a>

          <a
            href="#/chapel-interpreter"
            className="group inline-flex items-stretch rounded-lg bg-accent/60 hover:bg-accent transition-colors"
          >
            <span className="flex items-center px-4 border-r-2 border-dashed border-primary/30">
              <Languages className="w-5 h-5 text-secondary group-hover:-rotate-6 transition-transform" />
            </span>
            <span className="px-4 py-3">
              <span className="block text-[11px] uppercase tracking-[0.15em] text-primary/60">
                Volunteering
              </span>
              <span className="block font-display text-foreground group-hover:text-secondary transition-colors">
                Interpreting at the Class of 1959 Chapel &rarr;
              </span>
            </span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default MiscellaneousSection;
