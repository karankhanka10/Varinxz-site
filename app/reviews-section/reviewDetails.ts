import { StaticImageData } from "next/image";
import alex from "../../public/1.png";
import jerry from "../../public/2.png";
import mauro from "../../public/3.png";
import alan from "../../public/4.png";
import olamide from "../../public/5.png";
import umar from "../../public/6.png";

export type reviewProps = {
  name: string;
  role: string;
  company: string;
  profileImg: StaticImageData;
  testimonial: string;
  index: number;
};

export const reviewDetails = [
  {
    name: "Oliver Alex",
    role: "Founder and CEO",
    company: "Apex Growth Labs",
    profileImg: alex,
    testimonial:
      "Shubham’s Retell AI calling supercharged our outreach and support. It’s accurate, always-on, and converts more leads by handling calls with natural dialogs and smart follow-ups.",
  },
  {
    name: "Sofia Oloyede",
    role: "Head of Social Intelligence",
    company: "TrendForge Media",
    profileImg: jerry,
    testimonial:
      "Shubham’s X-Scrapper is phenomenal—now trending X posts are discoverable for any day and time. Campaigns improved fast with timely insights, boosting reach and engagement.",
  },
  {
    name: "Luca Reis",
    role: "Business Development Manager",
    company: "LeadLoom Ventures",
    profileImg: mauro,
    testimonial:
      "Exceptional solution—Shubham’s Reddit lead generator delivered qualified prospects fast and at scale. It pinpointed relevant subreddits and threads, fueling steady pipeline growth.",
  },
  {
    name: "Emilia Abdullahi",
    role: "Competitive Intelligence Lead",
    company: "RivalScope Analytics",
    profileImg: umar,
    testimonial:
      "Shubham’s company data analysis automation exposed competitor moves in real time and revealed gaps we could exploit. It guided strategy to outpace rivals decisively.",
  },
  {
    name: "Maria Sholanke",
    role: "Product Manager, Communications",
    company: "VoxLink Systems",
    profileImg: olamide,
    testimonial:
      "Shubham’s Telegram voice chat system gave us seamless chat with voice built-in. Teams and customers collaborate faster, and support resolution times dropped significantly.",
  },
  {
    name: "Noah Franciskovic",
    role: "Customer Experience Lead",
    company: "SwiftCart Commerce",
    profileImg: alan,
    testimonial:
      "Shubham’s e-commerce chatbot is outstanding—instantly answers questions, drives upsells, and reduces support load. Customers get help fast, and conversion rates keep rising.",
  },
  
];
