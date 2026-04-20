import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const timelineEntries = [
  {
    year: "APR 2025 – PRESENT",
    role: "Regional Marketing Manager",
    company: "Black Sheep Coffee",
  },
  {
    year: "JUN 2023 – JAN 2025",
    role: "Brand Marketing Manager",
    company: "Kitopi LLC",
  },
  {
    year: "OCT 2020 – MAY 2023",
    role: "Brand & Communications Manager",
    company: "Wild & The Moon",
  },
  {
    year: "JUL 2020 – OCT 2020",
    role: "Community Manager",
    company: "Letswork",
  },
  {
    year: "MAY 2019 – MAR 2020",
    role: "Management Trainee",
    company: "Al Tamimi & Company",
  },
  { year: "2017 – 2019", role: "Events Intern", company: "Fitze" },
];

export default function About() {
  const timelineRef = useRef(null);
  const isInView = useInView(timelineRef, { once: true, amount: 0.2 });

  return (
    <section id="about" className="py-[140px]">
      <div className="container mx-auto px-6">
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <span className="hud-label block mb-4">// ABOUT</span>
          <h2 className="section-title mb-6">About Me</h2>
          <div className="gradient-line"></div>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-16">
          <motion.div
            className="lg:w-[45%]"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <h3 className="font-light text-xl text-[#0A0A0F] mb-4">
              My Journey
            </h3>
            <p className="font-light text-[0.9rem] text-[#4A4A56] leading-[1.85] mb-6">
              I am a Regional Marketing Manager with 6+ years of experience
              building and scaling brands across F&B, lifestyle, and
              tech-enabled enterprise environments in the UAE and GCC markets.
            </p>
            <p className="font-light text-[0.9rem] text-[#4A4A56] leading-[1.85] mb-6">
              With a proven track record spanning GTM strategy, product
              launches, influencer ecosystems, PR, and creative direction, I
              consistently deliver campaigns that drive commercial results and
              long-term brand equity.
            </p>
            <p className="font-light text-[0.9rem] text-[#4A4A56] leading-[1.85] mb-6">
              I currently serve as Marketing Lead for the GCC at Black Sheep
              Coffee, owning full brand strategy and execution across digital,
              influencer, PR, in-store, and on-ground channels while managing a
              network of agencies and liaising with the global leadership team.
            </p>
            <p className="font-light text-[0.9rem] text-[#4A4A56] leading-[1.85] mb-6">
              Previously at Kitopi, a tech-enabled cloud kitchen enterprise, I
              led brand marketing for the second highest revenue-generating
              brand in the portfolio, pioneering new campaign channels and
              operating at the intersection of marketing, product, and growth
              across a fast-paced, data-driven environment.
            </p>

            <p className="font-light text-[0.9rem] text-[#4A4A56] leading-[1.85] mb-6">
              I actively incorporate AI into my day-to-day marketing workflow,
              from managing projects, building trackers, and creating briefs to
              optimising research and informing campaign strategy. I am
              constantly curious about how AI can support the creative angle of
              marketing and it has genuinely shifted how I approach performance
              campaigns, content ideation, and creative direction.
            </p>

            <p className="font-light text-[0.9rem] text-[#4A4A56] leading-[1.85] mb-6">
              I am passionate about environments where marketing sits at the
              intersection of brand and commercial growth, and keen to be part
              of something meaningful that pushes boundaries and makes a
              difference.
            </p>

            <p className="font-light text-[0.9rem] text-[#4A4A56] leading-[1.85] mb-6">
              If any of that resonates, I would love to connect and start a
              conversation.
            </p>
          </motion.div>

          <div className="lg:w-[55%]" ref={timelineRef}>
            <motion.div
              className="mb-8"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              <span className="hud-label block mb-2">// CAREER TRAJECTORY</span>
              <span
                className="block text-[0.65rem] uppercase tracking-[0.15em] text-[#8A8A96]"
                style={{ fontWeight: 300 }}
              >
                PROFESSIONAL CHRONOLOGY · 2017 – PRESENT
              </span>
            </motion.div>

            <div className="relative pl-8 md:pl-12">
              <div
                className="absolute left-[11px] md:left-[19px] top-0 w-px bg-[rgba(0,0,0,0.08)]"
                style={{ height: "100%" }}
              >
                <div
                  className="w-full bg-gradient-to-b from-[#A378FF] to-[rgba(0,0,0,0.05)]"
                  style={{
                    height: isInView ? "100%" : "0%",
                    transition: "height 1.5s ease-out",
                  }}
                />
              </div>

              <div className="space-y-6">
                {timelineEntries.map((entry, index) => (
                  <motion.div
                    key={index}
                    className="relative"
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.7,
                      ease: "easeOut",
                      delay: index * 0.15,
                    }}
                  >
                    <div
                      className="absolute top-5 bg-[#A378FF]"
                      style={{
                        left: "-21px",
                        width: "8px",
                        height: "8px",
                        transform: "rotate(45deg)",
                      }}
                    />

                    <div
                      className="absolute top-[23px] h-px bg-[rgba(0,0,0,0.08)]"
                      style={{
                        left: "-13px",
                        width: "13px",
                      }}
                    />

                    <div
                      className="glass-panel-static p-5"
                      style={{
                        boxShadow:
                          "inset 2px 0 0 rgba(163,120,255,0.4), inset 0 1px 0 rgba(255,255,255,0.8)",
                      }}
                    >
                      <span
                        className="inline-block mb-3 text-[0.65rem] uppercase tracking-[0.05em] text-[#A378FF] border border-[rgba(163,120,255,0.3)] px-2 py-[2px]"
                        style={{ fontWeight: 500 }}
                      >
                        {entry.year}
                      </span>
                      <h4
                        className="text-[0.95rem] text-[#0A0A0F] mb-1"
                        style={{ fontWeight: 300 }}
                      >
                        {entry.role}
                      </h4>
                      <p
                        className="text-[0.8rem] text-[#4A4A56] uppercase tracking-[0.15em]"
                        style={{ fontWeight: 300 }}
                      >
                        {entry.company}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
