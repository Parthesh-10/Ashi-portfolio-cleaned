import Image from "next/image";
import Link from "next/link";

const keywords = [
    "Context",
    "OutCome",
    "Key Stage",
    "Final Design",
    "Impact",
    "Learning & Next Step",
    "Contact",
];
const card = [
    {
        heading: "The goal",
        para: "Digitalise the new identity. Take our systems and strategies from offline marketing to online marketing.",
    },
    {
        heading: "The catch",
        para: "An identity that looks great on a hoarding can disappear in a feed. It had to work at thumbnail size, on any background.",
    },
    {
        heading: "The brief to myself",
        para: "One mark you can spot mid‑scroll. Simple enough to run everywhere, warm enough to remember.",
    },
];

const card2 = [
    {
        heading: "A logo with a joke in it",
        para: "“Dot” became an actual dot. Name and mark are the same idea.",
    },
    {
        heading: "A system, not a color",
        para: "The gradient is the brand color. The rest of the palette comes from its stops.",
    },
    {
        heading: "Digital‑ready",
        para: "Works as a wordmark, a logomark, an avatar, a favicon and a sticker.",
    },
];

const card3 = [
    {
        heading: "system, everywhere",
        para: "Same dot, gradient and voice on print and on screen.",
    },
    {
        heading: "layouts",
        para: "A gradient adapts to any size, post or banner.",
    },
    {
        heading: "spot it mid‑scroll",
        para: "A glowing ball stands out in a busy feed.",
    },
];
const card4 = [
    "Small ideas carry the most. One dot, a few colors, a reason for each, beat a hundred clever tricks.",
    "Design for the smallest screen first. If it works as an avatar, it works everywhere.",
    "If a joke explains itself in half a second, keep it.",
];
const card5 = [
    {
        heading: "Make the ball move",
        para: "Bounce, load, glow. Motion for the online world.",
    },
    {
        heading: "Social templates",
        para: "Ready‑made posts so the system is easy for the whole team.",
    },
    {
        heading: "Take it online, fully",
        para: "Move our offline systems and strategies onto digital channels.",
    },
];

export default function Dotvisible() {
    return (
        <>
            <div className="bg-[#FFF6EA] pb-10">
                <div className="min-h-[calc(100vh-10rem)] pt-50">
                    <div className="flex items-center justify-center mb-20">
                        <div className="w-100 h-100 absolute">
                            <Image
                                className="w-full h-full relative z-0"
                                src={`/casestudy/7d6a83929fb59bab0afbc95b4a822a4f9d0f75be.png`}
                                alt="dot"
                                sizes="50vw"
                                width={500}
                                height={500}
                                loading="eager"
                            />
                        </div>
                        <div className="w-200 z-10 text-center">
                            <h1 className="caseStudyHeading text-8xl font-bold mb-5">
                                A dot that does a lot more than “end a sentence”
                            </h1>
                            <p className="mt-5">
                                How a full stop become a brand, and how that brand packed its
                                bag and moved from offline to online
                            </p>

                            <div>
                                <Link href="/contact">
                                    <button className="contact clickable">
                                        <h5>Hire Me</h5>
                                        <div className="arrowDiv">
                                            <img
                                                src="/img/icon/arrowWhite.svg"
                                                alt=""
                                                className="arrow"
                                            />
                                            <img
                                                src="/img/icon/arrowWhite.svg"
                                                alt=""
                                                className="arrow2"
                                            />
                                        </div>
                                    </button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="w-full flex justify-center sticky top-25 mb-10  z-50">
                    <div className="w-fit h-fit flex items-center justify-center bg-white rounded-4xl border-2 border-[#ebd9c2]">
                        {keywords.map((x, index) => {
                            return (
                                <div key={index} className="m-5">
                                    <p className="font-bold">
                                        {" "}
                                        <span className="mr-2 text-orange-500">0{index + 1}</span>
                                        {x}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
                <div className="">
                    <div className="flex items-center mb-5">
                        <div className="w-4 h-4 gradient-orb"></div>
                        <p className="text-orange-500">01 CONTEXT</p>
                    </div>
                    <div>
                        <h1 className="subHeading text-6xl font-bold mb-5">Context</h1>
                        <p>
                            Dot Visible helps brands get seen, from cinema screens to digital.
                            Its home turf was offline. The goal: bring everything online.
                        </p>
                        <div className="flex justify-center items-center">
                            {card.map((x, index) => {
                                return (
                                    <div
                                        key={index}
                                        className="w-100 h-60 p-10 bg-white m-5 rounded-2xl border-2 border-[#f7e3ca]"
                                    >
                                        <div className="w-8 h-8 gradient-orb"></div>
                                        <h3 className="mt-2 mb-2 font-bold text-3xl">
                                            {x.heading}
                                        </h3>
                                        <p>{x.para}</p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
                <div className="p-20">
                    <div className="min-h-220 relative rounded-4xl z-20 overflow-hidden">
                        <Image
                            className="object-cover relative z-20"
                            fill
                            sizes="80vw"
                            src={`/casestudy/fcd53fbb62fac19f15699151d8dc5105b55fbf6b.png`}
                            alt="dotvisiblebanner"
                        />
                    </div>
                </div>
                <div className="min-h-200 flex items-center justify-center flex-wrap text-[#fff6ea] bg-black">
                    <div>
                        <div className="w-full mb-10">
                            <div className="flex items-center mb-5">
                                <div className="w-4 h-4 gradient-orb"></div>
                                <p className="text-orange-500">02 OUTCOME</p>
                            </div>
                            <h1 className="subHeading text-6xl font-bold mb-5">
                                One Dot <br /> One Wordmark <br /> One gradient
                            </h1>
                        </div>

                        <div className=" flex justify-center items-center">
                            {card2.map((x, index) => {
                                return (
                                    <div
                                        key={index}
                                        className="w-100 h-60 bg-[#0f0323] p-10 mr-5 rounded-2xl "
                                    >
                                        <div className="w-8 h-8 gradient-orb"></div>
                                        <h3 className="mt-2 mb-2 font-bold text-3xl">
                                            {x.heading}
                                        </h3>
                                        <p>{x.para}</p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
                <div>
                    <div className="w-full mb-10">
                        <div className="flex items-center mb-5">
                            <div className="w-4 h-4 gradient-orb"></div>
                            <p className="text-orange-500">03 KEY STAGE</p>
                        </div>
                        <h1 className="subHeading text-6xl font-bold mb-5">Key Stage</h1>
                        <p>
                            Six decisions. Each one has a reason in the brain and a reason in
                            the strategy.
                        </p>
                    </div>
                </div>
                <div>
                    <div className="w-full h-100 grid grid-cols-3  rounded-2xl overflow-hidden">
                        <div className=" relative col-span-1">
                            <Image
                                src={`/casestudy/0dcf0d3de62ba1d36542664f7cf0aa061116543e.png`}
                                fill
                                alt="casestudyimg"
                                sizes="50vw"
                            />
                        </div>
                        <div className="bg-white col-span-2 flex items-center p-10">
                            <div>
                                <div>
                                    <div className="roundOrangeCountDiv mb-4 "> 1</div>
                                    <h3 className="text-4xl text-black font-bold ">
                                        Say it with a dot.
                                    </h3>
                                </div>
                                <div>
                                    <p className="mt-2">
                                        <span className="text-orange-500 ">Psychology</span>. A
                                        visual pun is quick to get and fun to retell. What’s easy to
                                        decode is easy to remember.
                                    </p>
                                    <p className="mt-2">
                                        <span className="text-orange-500">Strategy</span>. The name
                                        and the logo carry one idea, so every touchpoint repeats it
                                        for free.ś
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="w-full h-100 grid grid-cols-3 mt-5  rounded-2xl overflow-hidden">
                        <div className="bg-white col-span-2 flex items-center p-10">
                            <div>
                                <div>
                                    <div className="roundOrangeCountDiv  mb-5"> 2</div>
                                    <h3 className="text-4xl text-black font-bold ">
                                        Keep it round.
                                    </h3>
                                </div>
                                <div>
                                    <p className="mt-2">
                                        <span className="text-orange-500">Psychology</span>. Circles
                                        feel friendly and complete. No sharp corners, so the brand
                                        feels approachable.
                                    </p>
                                    <p className="mt-2">
                                        <span className="text-orange-500">Strategy</span>. The name
                                        and the logo carry one idea, so every touchpoint repeats it
                                        for free.ś
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className=" relative col-span-1">
                            <Image
                                src={`/casestudy/301d4f46045942ab07b426762b2b733541fd9486.png`}
                                fill
                                alt="casestudyimg"
                                sizes="50vw"
                            />
                        </div>
                    </div>
                    <div className="w-full h-100 grid grid-cols-3  mt-5 rounded-2xl overflow-hidden">
                        <div className=" relative col-span-1">
                            <Image
                                src={`/casestudy/9241f765046daad4bab338cd9f90691b05dbad2a.png`}
                                fill
                                alt="casestudyimg"
                                sizes="50vw"
                            />
                        </div>
                        <div className="bg-white col-span-2 flex items-center p-10">
                            <div>
                                <div>
                                    <div className="roundOrangeCountDiv mb-4 "> 3</div>
                                    <h3 className="text-4xl text-black font-bold ">
                                        Flat dot to ball.
                                    </h3>
                                </div>
                                <div>
                                    <p className="mt-2">
                                        <span className="text-orange-500 ">Psychology</span>. Depth
                                        reads as real and a little premium. A ball feels like it’s
                                        about to move, and moving things get noticed.
                                    </p>
                                    <p className="mt-2">
                                        <span className="text-orange-500">Strategy</span>. Plain
                                        solid dots look like punctuation. The gradient makes it a
                                        character you can animate later.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="w-full h-100 grid grid-cols-3 mt-5  rounded-2xl overflow-hidden">
                        <div className="bg-white col-span-2 flex items-center p-10">
                            <div>
                                <div>
                                    <div className="roundOrangeCountDiv  mb-5"> 4</div>
                                    <h3 className="text-4xl text-black font-bold ">
                                        No single color. On purpose.
                                    </h3>
                                </div>
                                <div>
                                    <p className="mt-2">
                                        <span className="text-orange-500">Psychology</span>.Warm
                                        oranges say energy and confidence. A hit of purple adds
                                        depth, so we don’t look like every other orange brand.
                                    </p>
                                    <p className="mt-2">
                                        <span className="text-orange-500">Strategy</span>.A gradient
                                        adapts to any screen, post or banner. One system, endless
                                        layouts.
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className=" relative col-span-1">
                            <Image
                                src={`/casestudy/hjksdahfkldhsfhadsfhasdhf.png`}
                                fill
                                alt="casestudyimg"
                                sizes="50vw"
                            />
                        </div>
                    </div>
                    <div className="w-full h-100 grid grid-cols-3  mt-5 rounded-2xl overflow-hidden">
                        <div className=" relative col-span-1">
                            <Image
                                src={`/casestudy/dsfsdfsdfsddssdafsdfsdfasfasd.png`}
                                fill
                                alt="casestudyimg"
                                sizes="50vw"
                            />
                        </div>
                        <div className="bg-white col-span-2 flex items-center p-10">
                            <div>
                                <div>
                                    <div className="roundOrangeCountDiv mb-4 "> 5</div>
                                    <h3 className="text-4xl text-black font-bold ">
                                        Two fonts, zero fuss.
                                    </h3>
                                </div>
                                <div>
                                    <p className="mt-2">
                                        <span className="text-orange-500 ">Psychology</span>.Round,
                                        bold shapes echo the ball and feel friendly. Clean body text
                                        feels honest .
                                    </p>
                                    <p className="mt-2">
                                        <span className="text-orange-500">Strategy</span>. Both stay
                                        legible at small sizes on phones, which is where we’re
                                        headed.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="w-full h-100 grid grid-cols-3 mt-5  rounded-2xl overflow-hidden">
                        <div className="bg-white col-span-2 flex items-center p-10">
                            <div>
                                <div>
                                    <div className="roundOrangeCountDiv  mb-5"> 6</div>
                                    <h3 className="text-4xl text-black font-bold ">
                                        Sound like it looks.
                                    </h3>
                                </div>
                                <div>
                                    <p className="mt-2">
                                        <span className="text-orange-500">Psychology</span>. People
                                        trust brands that sound the same everywhere. Short, plain
                                        words feel honest.
                                    </p>
                                    <p className="mt-2">
                                        <span className="text-orange-500">Strategy</span>. One voice
                                        means any teammate can write a post that still sounds like
                                        us.
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className=" relative col-span-1">
                            <Image
                                src={`/casestudy/fsdfsdfasdfsadfsadfasdfasdfrtgwf.png`}
                                fill
                                alt="casestudyimg"
                                sizes="50vw"
                            />
                        </div>
                    </div>
                    <div className="mt-5 mb-5">
                        <h1 className="subHeading font-bold text-6xl">
                            Ideas that didn’t make the cut
                        </h1>
                        <div className="relative w-full h-200 object-cover mt-5">
                            <Image
                                className=""
                                src={`/casestudy/d9903369a3fbe865d12d0759de716ce48fb7767b.png`}
                                alt="caseStudyImg"
                                fill
                                sizes="100vw"
                            />
                        </div>
                    </div>
                    <div>
                        <div className="w-full mb-10">
                            <div className="flex items-center mb-5">
                                <div className="w-4 h-4 gradient-orb"></div>
                                <p className="text-orange-500">04 FINAL DESIGN</p>
                            </div>
                            <h1 className="subHeading text-6xl font-bold mb-5">
                                Final Design
                            </h1>
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                            <div className="w-full h-150 col-span-2 relative rounded-4xl overflow-hidden">
                                <Image
                                    sizes="100vw"
                                    fill
                                    src={`/casestudy/fsdafsfhghfghfdghjghfjdfg.png`}
                                    alt="casestudyimg"
                                />
                            </div>
                            <div className="w-full h-150 col-span-1 relative rounded-4xl overflow-hidden">
                                <Image
                                    fill
                                    sizes="100vw"
                                    src={`/casestudy/fsdfdsfdsfdsafasdfsdfgsdgsdfgdfgdf.png`}
                                    alt="casestudyimg"
                                />
                            </div>
                        </div>
                        <div className="flex justify-center items-center mt-2">
                            <div className="w-full h-70 m-2 flex justify-center items-center border-dashed border-[#f48a3c] rounded-4xl bg-[#ffe9cc]">
                                <div className="text-center">
                                    <p className="text-orange-500 font-medium">mockup space</p>
                                    <p>tote bag / merch</p>
                                </div>
                            </div>
                            <div className="w-full h-70 m-2 flex justify-center items-center rounded-4xl border-dashed border-[#f48a3c] bg-[#ffe9cc]">
                                <div className="text-center">
                                    <p className="text-orange-500 font-medium">mockup space</p>
                                    <p>social post</p>
                                </div>
                            </div>
                            <div className="w-full h-70 m-2 flex justify-center items-center rounded-4xl border-dashed border-[#f48a3c] bg-[#ffe9cc]">
                                <div className="text-center">
                                    <p className="text-orange-500 font-medium">mockup space</p>
                                    <p>website / digital ad</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div>
                    <div>
                        <Link href="/contact">
                            <button className="contact clickable">
                                <h5>See the impact</h5>
                                <div className="arrowDiv">
                                    <img
                                        src="/img/icon/arrowWhite.svg"
                                        alt=""
                                        className="arrow"
                                    />
                                    <img
                                        src="/img/icon/arrowWhite.svg"
                                        alt=""
                                        className="arrow2"
                                    />
                                </div>
                            </button>
                        </Link>
                    </div>
                </div>
                <div className="my-10 min-h-200 flex items-center justify-center flex-wrap text-[#fff6ea] bg-black">
                    <div>
                        <div className="w-full mb-10">
                            <div className="flex items-center mb-5">
                                <div className="w-4 h-4 gradient-orb"></div>
                                <p className="text-orange-500">05 IMPACT</p>
                            </div>
                            <h1 className="subHeading text-6xl font-bold mb-5"> Impact</h1>
                            <p>
                                The identity now travels from offline to online without changing
                                its face.
                            </p>
                        </div>

                        <div className=" flex justify-center items-center">
                            {card3.map((x, index) => {
                                return (
                                    <div
                                        key={index}
                                        className="w-100 h-60 bg-[#0f0323] p-10 mr-5 rounded-2xl "
                                    >
                                        <div className="w-8 h-8 gradient-orb"></div>
                                        <h3 className="mt-2 mb-2 font-bold text-3xl">
                                            {x.heading}
                                        </h3>
                                        <p>{x.para}</p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
                <div className="my-10">
                    <div className="w-full mb-10">
                        <div className="flex items-center mb-5">
                            <div className="w-4 h-4 gradient-orb"></div>
                            <p className="text-orange-500">06 LEARNINGS & NEXT STEPS</p>
                        </div>
                        <h1 className="subHeading text-6xl font-bold mb-5">
                            Learning & Next Steps
                        </h1>
                    </div>

                    <div className=" flex justify-center items-center">
                        {card4.map((x, index) => {
                            return (
                                <div
                                    key={index}
                                    className="w-100 h-60 bg-[#ffe9cc] p-10 mr-5 rounded-2xl "
                                >
                                    <div className="w-fit text-sm  px-4 py-1 mb-5 bg-[#2e1259] text-[#fff6ea] rounded-4xl">
                                        Learned
                                    </div>
                                    <p className="mt-2 mb-2  font-medium text-xl">{x}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
                <div>
                    <div className="w-full mb-10">
                        <div className="flex items-center mb-5">
                            <div className="w-4 h-4 gradient-orb"></div>
                            <p className="text-orange-500">06 NEXT STEP</p>
                        </div>
                        <h1 className="subHeading text-6xl font-bold mb-5">Next Step</h1>
                    </div>
                </div>

                <div>
                    <div className=" flex justify-center items-center">
                        {card5.map((x, index) => {
                            return (
                                <div
                                    key={index}
                                    className="w-100 h-60 bg-white p-10 mr-5 rounded-2xl "
                                >
                                    <div className="w-8 h-8 gradient-orb"></div>
                                    <h3 className="mt-2 mb-2 font-bold text-3xl">{x.heading}</h3>
                                    <p>{x.para}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
                <div className="min-h-150 bg-[#2e1259] mt-10 rounded-4xl p-10 text-[#fff6ea] flex   items-center">
                    {" "}
                    <div>
                        <div className="w-full h-fit mb-10">
                            <div className="flex items-center mb-5">
                                <div className="w-4 h-4 gradient-orb"></div>
                                <p className="text-orange-500">06 CONTACT INFORMATION</p>
                            </div>
                            <h1 className="subHeading text-8xl font-bold mb-5">
                                Let’s get you <br /> visible
                            </h1>
                            <div>
                                <Link href={`#`}>
                                    <button className="h-10 text-[1rem] font-bold text-center bg-[#fff6ea] text-[#2e1259] px-4 py-2 rounded-4xl border-none  ">
                                        Help with your brand
                                    </button>
                                </Link>
                                <Link href={`#`}>
                                    <button className="h-10 text-[1rem] bg-[#2e1259] text-[#fff6ea] font-bold text-center  ml-5 px-4 py-2 rounded-4xl border-[#fff6ea]  ">
                                        Back to top
                                    </button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
