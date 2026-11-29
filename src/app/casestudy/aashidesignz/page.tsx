import Image from "next/image";
import Link from "next/link";
import { Instrument_Serif } from "next/font/google";
import CaseStudyHero from "@/components/CaseStudyHero";
import PageContainer from "@/components/PageContainer";
import Reveal from "@/components/Reveal";

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["italic"],
  subsets: ["latin"],
  display: "swap",
});

const card1 = [
  {
    heading: "32+",
    para: "clients acquired",
  },
  {
    heading: "1 yr",
    para: "of constant tweaks, rounds and rewrites",
  },
  {
    heading: "8",
    para: "slides, one decision-making journey",
  },
];

const card2 = [
  {
    heading: "HIGHLIGHT 01",
    para: "It took a full year of changes, one round at a time.",
    styling: "bg-gradient-to-br from-[#D4BDF8] to-[#B388EB] text-[#2D2F44] border-[#B388EB]/40",
  },
  {
    heading: "HIGHLIGHT 02",
    para: "Built for owners who don’t speak marketing. Educating them matters as much as the deal.",
    styling: "bg-white text-[#2D2F44] border-[#313944]/40",
  },
  {
    heading: "HIGHLIGHT 03",
    para: "It’s my sales pitch, literally translated into slides.",
    styling: "bg-[#2D2F44] text-white border-[#2D2F44]",
  },
];
const card3 = [
  {
    heading: "32+",
    para: "clients acquired with it",
  },
  {
    heading: "~1 yr",
    para: "of continuous iterations",
  },
  {
    heading: "~90%",
    para: "client retention, in my experience",
  },
];

const keypoints = [
  "Why does Instagram need consistent content?",
  "Why does Google visibility matter?",
  "Why does a website need an enquiry form?",
  "Why aren’t views the same as business growth?",
];

const keypoints2 = [
  "Shows them what they’re missing.",
  "Explains what needs fixing.",
  "Shows exactly what we offer.",
  "Breaks down the execution plan.",
  "Builds credibility with real work and results.",
  "Makes the commercial arrangement clear.",
];

interface PitchDeckTab {
  imgSrc: string;
  heading: string;
  subheading: string;
  para: string[];
  image?: {
    src: string;
    width: number;
    height: number;
    alt: string;
  };
}

const tabs: PitchDeckTab[] = [
  {
    imgSrc: "gjkhdfdfgfdfgkvuycdfkv.png",
    heading: "THE INTRODUCTION",
    subheading: "First, establish what we're here to do.",
    para: [
      "A lead generation system, not just another social media management package.",
    ],
    image: {
      src: "/casestudy/pitch-deck/slide-01.webp",
      width: 1400,
      height: 788,
      alt: "Pitch deck slide 1: The introduction",
    },
  },
  {
    imgSrc: "gjkhdfdfgfdfgkvuycdfkv.png",
    heading: "THE PROFILE AUDIT",
    subheading: "Show them what they're missing.",
    para: [
      "A checklist of 16 digital business essentials: what's in place, what's missing, what needs attention. No vague promises. The client sees the gaps themselves.",
    ],
    image: {
      src: "/casestudy/pitch-deck/slide-02.webp",
      width: 1400,
      height: 788,
      alt: "Pitch deck slide 2: The profile audit",
    },
  },
  {
    imgSrc: "gjkhdfdfgfdfgkvuycdfkv.png",
    heading: "THE SERVICE BREAKDOWN",
    subheading: "Show them how we fix it.",
    para: [
      "Instagram and Facebook. Google and SEO. Website. Meta Ads. Lead Management. Every service has a purpose, and every purpose connects back to the business goal.",
    ],
    image: {
      src: "/casestudy/pitch-deck/slide-03.webp",
      width: 1400,
      height: 788,
      alt: "Pitch deck slide 3: The service breakdown",
    },
  },
  {
    imgSrc: "gjkhdfdfgfdfgkvuycdfkv.png",
    heading: "THE 90-DAY ROADMAP",
    subheading: "Make the bigger picture easier to understand.",
    para: [
      "Month 1: Audit & Fix. Month 2: Funnel Live. Month 3: Scale What Works. A growth roadmap instead of a pile of marketing terms.",
    ],
    image: {
      src: "/casestudy/pitch-deck/slide-04.webp",
      width: 1400,
      height: 788,
      alt: "Pitch deck slide 4: The 90-day roadmap",
    },
  },
  {
    imgSrc: "gjkhdfdfgfdfgkvuycdfkv.png",
    heading: "THE FIRST-MONTH PLAN",
    subheading: "Show them exactly what they're paying for.",
    para: [
      "Four weeks. Clearly defined tasks. Actual deliverables: 10 reels minimum, 10 posts minimum, Meta Ads, SEO, Instagram Ads, Website. No confusing packages or unexplained charges.",
    ],
    image: {
      src: "/casestudy/pitch-deck/slide-05.webp",
      width: 1400,
      height: 788,
      alt: "Pitch deck slide 5: The first-month plan",
    },
  },
  {
    imgSrc: "gjkhdfdfgfdfgkvuycdfkv.png",
    heading: "THE PROOF",
    subheading: "Don't just tell them. Show them.",
    para: [
      "Campaign performance, design work and brands we've worked with. They answer three questions:",
      " Can you deliver?",
      " Can you think strategically?",
      "Can we trust you?",
    ],
    image: {
      src: "/casestudy/pitch-deck/slide-06.webp",
      width: 1400,
      height: 788,
      alt: "Pitch deck slide 6: The proof",
    },
  },
  {
    imgSrc: "gjkhdfdfgfdfgkvuycdfkv.png",
    heading: "THE BUSINESS MODEL",
    subheading: "We don't sell six months before earning one month of trust.",
    para: [
      "Every client starts with a one-month plan. It lets us understand the business, execute, and check the work creates value. If it makes sense for both sides, we move to three or six months.",
    ],
    image: {
      src: "/casestudy/pitch-deck/slide-07.webp",
      width: 1400,
      height: 788,
      alt: "Pitch deck slide 7: The business model",
    },
  },
  {
    imgSrc: "gjkhdfdfgfdfgkvuycdfkv.png",
    heading: "THE CLOSE",
    subheading: "Let's turn your business into a brand.",
    para: [
      "No unnecessary explanations. Just a clear invitation to get started.",
    ],
    image: {
      src: "/casestudy/pitch-deck/slide-08.webp",
      width: 1400,
      height: 788,
      alt: "Pitch deck slide 8: The close",
    },
  },
];

export default function Aashidesignz() {
  return (
    <div className="bg-[#F7F1FF]">
      <CaseStudyHero />
      <PageContainer as="section" className="box-border py-12 lg:py-16">
        <div className="lg:max-w-[820px]">
          <Reveal delay={0}>
            <div className="inline-flex items-center rounded-full border border-[#313944] bg-white px-3 py-0.5">
              <span className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#313944]">
                CONTEXT
              </span>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <h2 className="mt-4 text-[clamp(1.75rem,3.6vw,3.25rem)] font-bold leading-[1.05] tracking-tight text-[#2D2F44]">
              Most owners don’t care
              <br />
              how their Instagram looks.
              <br />
              Until it{" "}
              <span
                className={`${instrumentSerif.className} italic font-normal text-[#B388EB]`}
              >
                costs them customers.
              </span>
            </h2>
          </Reveal>

          <Reveal delay={240}>
            <p className="mt-4 text-sm md:text-base leading-relaxed text-[#65696E]">
              Many of my clients are established business owners. They know their
              business inside out, but digital marketing? Not so much.
            </p>
          </Reveal>

          <Reveal delay={360}>
            <ul className="mt-5 list-none m-0 p-0 border-t border-[#E5DAF6]">
              {keypoints.map((x, index) => (
                <li
                  key={index}
                  className="min-h-[48px] py-2.5 flex items-center gap-3 border-b border-[#E5DAF6]"
                >
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#B388EB]"
                    aria-hidden="true"
                  />
                  <span className="text-sm md:text-[15px] font-semibold text-[#2D2F44]">
                    {x}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={480}>
            <p className="mt-5 text-sm md:text-base leading-relaxed text-[#65696E]">
              Selling digital marketing wasn’t just selling a service. It was
              explaining what the service could actually do. I needed a proposal
              that did both.
            </p>
          </Reveal>
        </div>

        <Reveal delay={540}>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            {card2.map((x, index) => (
              <div
                key={index}
                className={`${x.styling} box-border rounded-[20px] border p-5 flex flex-col justify-start`}
              >
                <p className="text-[10px] font-bold uppercase tracking-[0.08em] opacity-75">
                  {x.heading}
                </p>
                <p className="mt-2 text-sm md:text-[15px] font-semibold leading-snug">
                  {x.para}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </PageContainer>

      <PageContainer as="section" className="box-border py-10 lg:py-14">
        <div className="box-border rounded-3xl bg-[#2D2F44] p-6 sm:p-8 lg:px-14 lg:py-12 text-white flex flex-col justify-center lg:min-h-[calc(100svh-140px)]">
          <div className="lg:max-w-[760px]">
            <Reveal delay={0}>
              <div className="inline-flex items-center rounded-full border border-white/60 px-3 py-0.5">
                <span className="text-[10px] font-bold uppercase tracking-[0.08em] text-white">
                  THE OUTCOME
                </span>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <h2 className="mt-5 text-[clamp(1.75rem,3.6vw,3.25rem)] font-bold leading-[1.05] tracking-tight text-white">
                An eight-slide proposal that became a{" "}
                <span
                  className={`${instrumentSerif.className} italic font-normal text-[#B388EB]`}
                >
                  sales system.
                </span>
              </h2>
            </Reveal>

            <Reveal delay={240}>
              <p className="mt-4 text-base lg:text-lg leading-relaxed text-white/75">
                No list of services and prices. A presentation that walks the
                client through the whole decision, and most of the time I hear a
                yes with immediate payment.
              </p>
            </Reveal>
          </div>

          <Reveal delay={360}>
            <ul className="mt-8 list-none m-0 p-0 border-t border-white/10">
              {keypoints2.map((x, index) => (
                <li
                  key={index}
                  className="min-h-[48px] py-3 flex items-center gap-3 border-b border-white/10"
                >
                  <span
                    className="h-2 w-2 shrink-0 rounded-full bg-[#B388EB]"
                    aria-hidden="true"
                  />
                  <span className="text-sm md:text-[15px] font-medium text-white">
                    {x}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </PageContainer>
      <PageContainer as="section" className="box-border py-12 lg:py-16">
        <div className="lg:max-w-[820px]">
          <Reveal delay={0}>
            <div className="inline-flex items-center rounded-full border border-[#313944] bg-white px-3 py-0.5">
              <span className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#313944]">
                KEY STAGE
              </span>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <h2 className="mt-4 text-[clamp(1.75rem,3.6vw,3.25rem)] font-bold leading-[1.05] tracking-tight text-[#2D2F44]">
              Eight slides. Every one has a{" "}
              <span
                className={`${instrumentSerif.className} italic font-normal text-[#B388EB]`}
              >
                job.
              </span>
            </h2>
          </Reveal>

          <Reveal delay={240}>
            <p className="mt-3 text-sm md:text-base leading-relaxed text-[#65696E]">
              Here’s the actual deck, slide by slide, with the thinking behind each.
            </p>
          </Reveal>
        </div>

        <div>
          {[tabs.slice(0, 3), tabs.slice(3, 6), tabs.slice(6, 8)].map(
            (group, groupIdx) => (
              <div
                key={groupIdx}
                className="mt-8 lg:mt-10 lg:min-h-[calc(100svh-120px)] flex flex-col justify-center gap-8 lg:gap-10"
              >
                {group.map((x, localIdx) => {
                  const index = groupIdx * 3 + localIdx;
                  const isOdd = index % 2 !== 0;

                  return (
                    <div
                      key={index + 1}
                      className={`w-full py-2 lg:py-3 flex flex-col gap-5 lg:gap-10 lg:items-center ${
                        isOdd ? "lg:flex-row-reverse" : "lg:flex-row"
                      }`}
                    >
                      <div className="w-full lg:w-[36%] shrink-0">
                        <Reveal delay={localIdx * 120}>
                          <div className="box-border w-full rounded-xl md:rounded-2xl border border-[#2D2F44] bg-white shadow-[6px_6px_0_0_#2D2F44] overflow-hidden">
                            <div
                              className="flex items-center gap-1.5 px-3 py-2 border-b border-[#2D2F44]/15 bg-white"
                              aria-hidden="true"
                            >
                              <span className="h-2 w-2 rounded-full bg-[#B388EB]" />
                              <span className="h-2 w-2 rounded-full bg-[#EAF77F]" />
                              <span className="h-2 w-2 rounded-full bg-[#2D2F44]" />
                            </div>
                            <div className="relative aspect-video w-full bg-[#E7DAF9]/40 overflow-hidden">
                              {x.image ? (
                                <Image
                                  src={x.image.src}
                                  alt={x.image.alt}
                                  fill
                                  quality={85}
                                  sizes="(min-width: 1024px) 36vw, 92vw"
                                  className="object-cover"
                                />
                              ) : null}
                            </div>
                          </div>
                        </Reveal>
                      </div>

                      <div className="flex-1 min-w-0">
                        <Reveal delay={localIdx * 120 + 60}>
                          <p className="text-[clamp(2.5rem,5vw,4.5rem)] font-bold leading-[0.95] text-[#D4B7FC]">
                            0{index + 1}
                          </p>
                        </Reveal>
                        <Reveal delay={localIdx * 120 + 120}>
                          <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.08em] text-[#B388EB]">
                            {x.heading}
                          </p>
                          <p className="mt-1 text-[clamp(1.125rem,1.6vw,1.5rem)] font-bold leading-snug text-[#2D2F44]">
                            {x.subheading}
                          </p>
                        </Reveal>
                        <Reveal delay={localIdx * 120 + 180}>
                          <div className="mt-1.5 max-w-[46ch] text-xs md:text-sm leading-relaxed text-[#65696E]">
                            {x.para.length > 1 ? (
                              <>
                                <p>{x.para[0]}</p>
                                <p className="mt-1 font-medium text-[#2D2F44]/80">
                                  {x.para.slice(1).map((q) => q.trim()).join(" · ")}
                                </p>
                              </>
                            ) : (
                              <p>{x.para[0]}</p>
                            )}
                          </div>
                        </Reveal>
                      </div>
                    </div>
                  );
                })}
              </div>
            )
          )}
        </div>
      </PageContainer>
      <PageContainer as="section" className="box-border py-12 lg:py-16">
        <div className="lg:max-w-[760px]">
          <Reveal delay={0}>
            <div className="inline-flex items-center rounded-full border border-[#313944] bg-white px-3 py-0.5">
              <span className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#313944]">
                IMPACT
              </span>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <h2 className="mt-4 text-[clamp(1.75rem,3.6vw,3.25rem)] font-bold leading-[1.05] tracking-tight text-[#2D2F44]">
              One proposal. 32+ client acquisitions.
            </h2>
          </Reveal>

          <Reveal delay={240}>
            <p className="mt-3 text-sm md:text-base leading-relaxed text-[#65696E]">
              What started as a presentation became a repeatable sales process.
            </p>
          </Reveal>
        </div>

        <Reveal delay={360}>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {card3.map((x, index) => (
              <div
                key={index}
                className="box-border rounded-[22px] border border-[#313944] bg-white p-5 flex flex-col justify-center"
              >
                <p className="text-3xl md:text-4xl font-bold leading-none text-[#2D2F44]">
                  {x.heading}
                </p>
                <p className="mt-2 text-xs leading-snug text-[#65696E]">
                  {x.para}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={480}>
          <p className="mt-6 lg:max-w-[720px] text-sm md:text-base leading-relaxed text-[#65696E]">
            The consistent structure covers services, deliverables and
            expectations. And the bigger win: I don’t explain digital marketing
            from scratch in every sales call. The proposal does a large part of
            that.
          </p>
        </Reveal>
      </PageContainer>

      <PageContainer as="section" className="box-border py-12 lg:py-16">
        <div className="lg:max-w-[760px]">
          <Reveal delay={0}>
            <div className="inline-flex items-center rounded-full border border-[#313944] bg-white px-3 py-0.5">
              <span className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#313944]">
                LEARNINGS &amp; NEXT STEPS
              </span>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <h2 className="mt-4 text-[clamp(1.75rem,3.6vw,3.25rem)] font-bold leading-[1.05] tracking-tight text-[#2D2F44]">
              Good design doesn’t just make information look better. It makes{" "}
              <span
                className={`${instrumentSerif.className} italic font-normal text-[#B388EB]`}
              >
                decisions easier.
              </span>
            </h2>
          </Reveal>

          <Reveal delay={240}>
            <p className="mt-4 text-sm md:text-base leading-relaxed text-[#65696E]">
              Understanding the person on the other side matters as much as
              understanding the business. A business owner doesn’t need more
              marketing jargon. They need to see where they’re losing
              opportunities, what can be done, and whether the investment makes
              sense. After 32+ clients, it’s still evolving.
            </p>
          </Reveal>
        </div>
      </PageContainer>

      <PageContainer as="section" className="box-border py-10 lg:py-14">
        <div className="box-border p-8 lg:p-12 bg-[#CAA9F7] rounded-3xl">
          <div className="inline-flex items-center rounded-full border border-[#313944] bg-[#EADCFE] px-3 py-0.5 mb-6">
            <span className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#313944]">
              CONTACT
            </span>
          </div>
          <h2 className="text-[clamp(1.75rem,3.6vw,3.25rem)] font-bold leading-[1.05] tracking-tight text-[#2D2F44] mb-4">
            Having a business to grow
          </h2>
          <p className="text-sm md:text-base text-[#2D2F44]/80">
            Let’s build business that make business sense
          </p>
          <Link href="/contact" className="inline-block mt-8">
            <button
              type="button"
              className="bg-black text-white p-2 px-5 flex items-center justify-center gap-2 rounded-4xl cursor-pointer"
            >
              <span className="text-[0.9rem] font-medium">
                Say hello - Aashi Designz
              </span>
              <div className="arrowDiv">
                <img src="/img/icon/arrowWhite.svg" alt="" className="arrow" />
                <img src="/img/icon/arrowWhite.svg" alt="" className="arrow2" />
              </div>
            </button>
          </Link>
        </div>
      </PageContainer>
    </div>
  );
}
