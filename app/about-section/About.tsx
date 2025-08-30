import SongCarousel from "./SongCarousel";
import "../animations/animate.css";
import AnimatedBody from "../animations/AnimatedBody";
import AnimatedTitle from "../animations/AnimatedTitle";

const About = () => {
  return (
    <section
      className="relative z-10 w-full items-center justify-center overflow-hidden bg-[#0E1016] bg-cover bg-center pt-16 pb-36 md:pt-20 md:pb-44 lg:pt-20 lg:pb-56"
      id="about"
    >
      <div className="mx-auto flex w-[90%] flex-col items-center justify-center lg:max-w-[1212.8px]">
        <AnimatedTitle
          text={
            "I TURN CLIENTS EFFICIENT WORKFLOWS AUTOMATE AND PROFIT ACCELERATING"
          }
          className={
            "mb-10 text-left text-[40px] font-bold leading-[0.9em] tracking-tighter text-[#e4ded7] sm:text-[45px] md:mb-16 md:text-[60px] lg:text-[80px]"
          }
          wordSpace={"mr-[14px]"}
          charSpace={"mr-[0.001em]"}
        />

        <div className="mx-auto flex w-[100%] flex-col lg:max-w-[1200px] lg:flex-row lg:gap-20">
          <div className="mb-10 flex w-[100%] flex-col gap-4 text-[18px] font-medium  leading-relaxed tracking-wide text-[#e4ded7] md:mb-16 md:gap-6 md:text-[20px] md:leading-relaxed lg:mb-16  lg:max-w-[90%] lg:text-[24px] ">
            <AnimatedBody
              text={
                "I buildflows for seamless, revenue-driving ops that automate and integrate for client teams.I’m dedicated toward crafting workflows that save on overhead."
              }
            />
            <AnimatedBody
              text={
                "Whether I’m automating a smart data pipeline or building a robust integration, I’m always focused to deliver outcomes clients can measure.I love orchestrating with modern connectors and keeping up-to-date with the newest shifts across the ops stack."
              }
              className={"hidden"}
            />
            <AnimatedBody
              text={
                "Beyond my role as a workflow architect, I'm an active mentor in tech communities on campus.As a leader with the Google Automation Builders Group and Microsoft Learn Automation Ambassadors, I've run workshops and mentored other founders."
              }
            />
            <AnimatedBody
              text={
                "When I’m not shipping, you can find me auto-building flows, hanging out with clients, scaling out marketing funnels, or optimizing new ops in my favorite stacks like CRM, API tools, and Chat bots."
              }
            />
            <AnimatedBody
              text={
                "I'm currently building out some impactful workflows that I can't wait to deploy with you.But I’m always eager to take new automation requests and partnerships."
              }
            />
          </div>

          <div className="mb-24 flex w-[100%] flex-col gap-4 text-[18px] font-normal leading-relaxed tracking-wide text-[#e4ded7]/80 sm:mb-32 md:mb-40 md:gap-6 md:text-[16px] md:leading-normal lg:mt-0 lg:mb-16 lg:max-w-[30%] lg:text-[18px]">
            <div className="flex flex-col gap-4 md:gap-3">
              <AnimatedTitle
                text={"Automation Tools"}
                className={
                  "text-[24px] text-[#e4ded7] md:text-[30px] lg:text-[20px]"
                }
                wordSpace={"mr-[0.25em]"}
                charSpace={"mr-[0.01em]"}
              />
              <AnimatedBody
                text={
                  "Workflow (n8n+), Nodes, Next.js, Type-Safety, Airtable API, Triggers, Error Handlers, Custom Function Nodes, Webhooks, JSON5, Git/GitFlow, SessAuth, Form IO."
                }
              />
            </div>
            <div className="flex flex-col gap-3">
              <AnimatedTitle
                text={"AI Workflows"}
                className={
                  "text-[24px] text-[#e4ded7] md:text-[30px] lg:text-[20px]"
                }
                wordSpace={"mr-[0.25em]"}
                charSpace={"mr-[0.01em]"}
              />
              <AnimatedBody
                text={
                  "Webhook to CRM Lead Intake, Gmail Attachment Saver to Drive, Slack Mention Triage to Jira, Stripe New Payment to Slack Alert, RSS Feed to LinkedIn Poster"
                }
              />
            </div>
            <div className="flex flex-col gap-3">
              <AnimatedTitle
                text={"Data Storing Tools"}
                className={
                  "text-[24px] text-[#e4ded7] md:text-[30px] lg:text-[20px]"
                }
                wordSpace={"mr-[0.25em]"}
                charSpace={"mr-[0.01em]"}
              />
              <AnimatedBody
                text={
                  "Google Sheets, Gmail, Slack, Telegram, Notion, Airtable, Google Drive, HubSpot, Stripe."
                }
              />
            </div>
          </div>
        </div>
        <div className="mt-10 flex flex-col md:-mt-0 lg:mt-28">
          <SongCarousel />
          <AnimatedBody
            text="A few of my works which you can buy from Ko-Fi few of them are free of cost :)"
            className="absolute bottom-10 right-0 left-0 mx-auto w-[90%] text-center text-[14px] font-semibold uppercase text-[#e4ded7] sm:w-[500px] md:bottom-12 md:w-[550px] md:text-[16px] "
          />
        </div>
      </div>
    </section>
  );
};

export default About;
