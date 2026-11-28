import Image from "next/image";
import Link from "next/link";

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

    styling: "bg-[#c19cf2] text-[#2d2f4a]",
  },
  {
    heading: "HIGHLIGHT 02",
    para: "Built for owners who don't speak marketing. Educating them matters as much as the deal.",

    styling: "bg-[#ffffff] text-[#2d2f4a]",
  },
  {
    heading: "HIGHLIGHT 03",
    para: "It's my sales pitch, literally translated into slides.",
    styling: "bg-[#2d2f4a] text-[#ffffff]",
  },
];
const card3 = [
  {
    heading: "32+",
    para: "clients acquired with it",
  },
  {
    heading: "1yr",
    para: "of continuous iterations",
  },
  {
    heading: "90%",
    para: "client retention, in my experience",
  },
];

const keypoints = [
  "Why does Instagram need consistent content?",
  "Why does Google visibility matter?",
  "Why does a website need an enquiry form?",
  "Why aren't views the same as business growth?",
];

const keypoints2 = [
  "Shows them what they're missing.",
  "Explains what needs fixing.",
  "Shows exactly what we offer.",
  "Breaks down the execution plan.",
  "Builds credibility with real work and results.",
  "Makes the commercial arrangement clear.",
];

const tabs = [
  {
    imgSrc: "gjkhdfdfgfdfgkvuycdfkv.png",
    heading: "THE INTRODUCTION",
    subheading: "First, establish what we're here to do.",
    para: [
      "A lead generation system, not just another social media management package.",
    ],
  },
  {
    imgSrc: "gjkhdfdfgfdfgkvuycdfkv.png",
    heading: "THE PROFILE AUDIT",
    subheading: "Show them what they're missing.",
    para: [
      "A checklist of 16 digital business essentials: what's in place, what's missing, what needs attention. No vague promises. The client sees the gaps themselves.",
    ],
  },
  {
    imgSrc: "gjkhdfdfgfdfgkvuycdfkv.png",
    heading: "THE SERVICE BREAKDOWN",
    subheading: "Show them how we fix it.",
    para: [
      "Instagram and Facebook. Google and SEO. Website. Meta Ads. Lead Management. Every service has a purpose, and every purpose connects back to the business goal.",
    ],
  },
  {
    imgSrc: "gjkhdfdfgfdfgkvuycdfkv.png",
    heading: "THE 90-DAY ROADMAP",
    subheading: "Make the bigger picture easier to understand.",
    para: [
      "Month 1: Audit & Fix. Month 2: Funnel Live. Month 3: Scale What Works. A growth roadmap instead of a pile of marketing terms.",
    ],
  },
  {
    imgSrc: "gjkhdfdfgfdfgkvuycdfkv.png",
    heading: "THE FIRST-MONTH PLAN",
    subheading: "Show them exactly what they're paying for.",
    para: [
      "Four weeks. Clearly defined tasks. Actual deliverables: 10 reels minimum, 10 posts minimum, Meta Ads, SEO, Instagram Ads, Website. No confusing packages or unexplained charges.",
    ],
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
  },
  {
    imgSrc: "gjkhdfdfgfdfgkvuycdfkv.png",
    heading: "THE BUSINESS MODEL",
    subheading: "We don't sell six months before earning one month of trust.",
    para: [
      "Every client starts with a one-month plan. It lets us understand the business, execute, and check the work creates value. If it makes sense for both sides, we move to three or six months.",
    ],
  },
  {
    imgSrc: "gjkhdfdfgfdfgkvuycdfkv.png",
    heading: "THE CLOSE",
    subheading: "Let's turn your business into a brand.",
    para: [
      "No unnecessary explanations. Just a clear invitation to get started.",
    ],
  },
];

export default function Aashidesignz() {
  return (
    <div className="bg-[#F7F1FF]">
      <div className="pt-30">
        <div className="w-fit bg-white p-2 px-4 mb-10 border border-black rounded-4xl">
          <p className="font-bold text-md">CASE STUDY . SALES DESIGN</p>
        </div>
        <h1 className="text-8xl">
          The pitch deck that <br /> closed{" "}
          <span className="text-[#9B6AE0]">32+ client</span>
        </h1>
        <p className="text-2xl">
          One year. Eight slides. A sales pitch, translated into a visual one, <br />
          for business owners who never wanted a lecture on digital marketing.
        </p>
        <div className="flex justify-center items-center">
          {card1.map((x, index) => {
            return (
              <div
                key={index}
                className="w-100 h-50 m-2 flex items-center p-5 bg-white border rounded-4xl"
              >
                <div>
                  <p className="w-full font-bold text-6xl mb-2">{x.heading}</p>
                  <p>{x.para}</p>
                </div>
              </div>
            );
          })}
        </div>
        <div className="w-full h-150 relative object-cover">
          <Image
            className=""
            fill
            src={`/casestudy/fsdfa.png`}
            alt="aashidesignz design pitch"
            sizes="80vw"
          />
        </div>
      </div>
      <div>
        <div className="w-fit bg-white p-2 px-4 mb-10 border border-black rounded-4xl">
          <p className="font-bold text-md">CONTEXT</p>
        </div>

        <h1 className="text-8xl">
          Most owners don't care <br /> how their Instagram looks. <br /> Until
          it
          <span className="text-[#9B6AE0]"> costs them customers. </span>
        </h1>
        <p className="text-2xl">
          Many of my clients are established business owners. They know their
          business inside out, but digital marketing? Not so much.
        </p>
        <div>
          {keypoints.map((x, index) => {
            return (
              <div
                key={index}
                className="py-4 flex items-center border-b-2 border-[#EFE9F7]"
              >
                <div className="w-3 h-3 bg-[#9b6ae0] rounded-[50%] mr-2"></div>
                <p className="text-xl font-medium">{x}</p>
              </div>
            );
          })}
        </div>
        <p className="text-2xl">
          Selling digital marketing wasn't just selling a service. It was
          explaining what <br /> the service could actually do. I needed a
          proposal that did both.
        </p>
        <div className="flex items-center justify-center">
          {card2.map((x, index) => {
            return (
              <div
                key={index}
                className={`${x.styling} w-100 h-50 p-5 m-2  flex items-center rounded-4xl border`}
              >
                <div>
                  <p className="text-sm mb-2">{x.heading}</p>
                  <p className="text-xl font-bold">{x.para}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="p-10">
        <div className="bg-[#2d2f4a] p-10 text-white rounded-4xl">
          <div className="w-fit   p-2 px-4 mb-10 border border-white rounded-4xl">
            <p className="font-bold text-md">THE OUTCOME</p>
          </div>
          <h1 className="text-8xl mb-5">
            An eight-slide proposal that became a
            <span className="text-[#9B6AE0]">
              <i> sales system.</i>
            </span>
          </h1>
          <p className="text-2xl">
            No list of services and prices. A presentation that walks the client
            through the whole decision, and most of the time I hear a yes with
            immediate payment.
          </p>
          <div className="mt-5">
            {keypoints2.map((x, index) => {
              return (
                <div
                  key={index}
                  className="py-4 flex items-center border-b-2 border-[#2A2C44]"
                >
                  <div className="w-3 h-3 bg-[#9b6ae0] rounded-[50%] mr-2"></div>
                  <p className="text-xl font-medium">{x}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div>
        <div className="w-fit bg-white p-2 px-4 mb-10 border border-black rounded-4xl">
          <p className="font-bold text-md">KEY STAGE</p>
        </div>
        <h1 className="text-8xl mb-5">
          Eight slides. Every one has a
          <span className="text-[#9B6AE0]">
            <i> job.</i>
          </span>
        </h1>
        <p className="text-2xl">
          Here's the actual deck, slide by slide, with the thinking behind each.
        </p>

        <div>
          {tabs.map((x, index) => {
            const isOdd = index % 2 !== 0;

            return (
              <div
                key={index + 1}
                className={`w-full h-150 flex items-center overflow-hidden ${
                  isOdd ? "flex-row-reverse" : "flex-row"
                }`}
              >
                <div className="flex-1 min-w-0 h-full relative overflow-hidden">
                  <Image
                    sizes="50vw"
                    fill
                    className="object-cover"
                    src={`/casestudy/${x.imgSrc}`}
                    alt={x.heading || "aashidesign keystages img"}
                  />
                </div>

                <div className="flex-1 min-w-0 h-full flex items-center p-6">
                  <div>
                    <p className="text-9xl text-[#D4B7FC] font-bold">
                      0{index + 1}
                    </p>
                    <p className="text-[#9B6AE0] text-sm font-medium">
                      {x.heading}
                    </p>
                    <p className="text-4xl font-bold mt-2">{x.subheading}</p>
                    <div>
                      {x.para.map((y, i) => (
                        <p key={i}>{y}</p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div>
        <div className="w-fit   p-2 px-4 mb-10 border border-white rounded-4xl">
          <p className="font-bold text-md">THE IMPACT</p>
        </div>
        <h1 className="text-8xl mb-5">
          One proposal. 32+ client acquisitions.
        </h1>
        <p className="text-2xl">
          What started as a presentation became a repeatable sales process.
        </p>
        <div className="flex items-center justify-center">
          {card3.map((x, index) => {
            return (
              <div
                key={index}
                className={` w-100 h-50 p-5 m-2  flex items-center rounded-4xl border`}
              >
                <div>
                  <p className="text-6xl font-bold mb-2">{x.heading}</p>
                  <p className="text-xl ">{x.para}</p>
                </div>
              </div>
            );
          })}
        </div>
        <p>
          The consistent structure covers services, deliverables and
          expectations. And the bigger win: I don't explain digital marketing
          from scratch in every sales call. The proposal does a large part of
          that.
        </p>
      </div>
      <div>
        <div className="w-fit   p-2 px-4 mb-10 border border-white rounded-4xl">
          <p className="font-bold text-md">LEARNING & NEXT STEP</p>
        </div>
        <div className="w-[50%]">
          <h1 className="text-8xl mb-5">
            Good design doesn't just make information look better. It makes
            <span className="text-[#9B6AE0]"> decisions easier.</span>
          </h1>
          <p className="text-2xl">
            Understanding the person on the other side matters as much as
            understanding the business. A business owner doesn't need more
            marketing jargon. They need to see where they're losing
            opportunities, what can be done, and whether the investment makes
            sense. After 32+ clients, it's still evolving.
          </p>
        </div>
      </div>
      <div className="p-10">
        <div className=" p-10 bg-[#CAA9F7] rounded-4xl">
          <div className="w-fit bg-[#EADCFE] p-2 px-4 mb-10 border border-black rounded-4xl">
            <p className="font-bold text-md">CONTACT</p>
          </div>
          <h1 className="text-8xl mb-5">Having a business to grow</h1>
          <p>Let's build business that make business sense</p>
          <Link href="/contact" className="mt-10">
            <button className=" bg-black text-white p-2 px-4 flex items-center justify-center rounded-4xl  ">
              <h5 className="text-[0.9rem]">Say hello - Aashi Designz</h5>
              <div className="arrowDiv">
                <img src="/img/icon/arrowWhite.svg" alt="" className="arrow" />
                <img src="/img/icon/arrowWhite.svg" alt="" className="arrow2" />
              </div>
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
