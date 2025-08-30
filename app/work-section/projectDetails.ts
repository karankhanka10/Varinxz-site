export type ProjectProps = {
  id: number;
  name: string;
  description: string;
  technologies: string[];
  github: string;
  demo: string;
  image: string;
  available: boolean;
};

export const devProjects = [
  {
    id: 0,
    name: "Retell",
    description:
      "Retell AI automates calls reliably, Retell AI handles inbound calls smartly, Retell AI powers 24/7 call routing..",
    technologies: ["Retell", "Google Calender", "N8N"],
    github: "https://x.com/bhattbuilds/status/1954930273893663093?s=48",
    demo: "https://ko-fi.com/s/148e3d8b75",
    image: require(".//../../public/projects/first.png"),
    available: true,
  },
  {
    id: 1,
    name: "data analyzer",
    description:
      "This is a platform for a Data Analyzer to showcase its intelligent insights tailored to meet the evolving needs of enterprises.",
    technologies: ["Firecrawl", "Google Sheet", "Python"],
    github: "https://x.com/bhattbuilds/status/1952408816965791869?s=48",
    demo: "https://ko-fi.com/s/aba2395916",
    image: require(".//../../public/projects/second.png"),
    available: true,
  },
  {
    id: 2,
    name: "Lead generation",
    description:
      "Built specifically for a Reddit lead-gen site, this automation tool lets them present community-driven lead capture solutions tailored to their customers' needs.",
    technologies: ["Reddit", "Gemini", "Spreadsheet"],
    github: "https://x.com/bhattbuilds/status/1958577863235432736?s=48",
    demo: "https://ko-fi.com/s/22fff61cab",
    image: require(".//../../public/projects/third.png"),
    available: true,
  },
  {
    id: 3,
    name: "X-Scraper",
    description:
      "Built specifically for an X scraper, this automation lets them present any-date, any-time n8n scraping solutions tailored to their customers' needs..",
    technologies: ["X-api", "Google Sheet", "Python"],
    github: "https://x.com/bhattbuilds/status/1961082307256979465?s=48",
    demo: "https://ko-fi.com/s/4d146d2989",
    image: require(".//../../public/projects/fourth.png"),
    available: true,
  },
  {
    id: 4,
    name: "Voice Chat",
    description:
      "Built a Telegram voice chat system, this N8N automation lets them present n8n-powered voice and text interactions tailored to their customers' needs..",
    technologies: ["Telegram Bot", "Gemini", "N8N"],
    github: "https://x.com/bhattbuilds/status/1958934650082001215?s=48",
    demo: "https://ko-fi.com/s/afe0bcd43a",
    image: require(".//../../public/projects/fifth.png"),
    available: true,
  },
  // {
  //   id: 4,
  //   name: "SkyWatch",
  //   description:
  //     "SkyWatch is a convenient and user-friendly tool that allows you to quickly and easily check the current weather and forecast for the next 2 days in any city.",
  //   technologies: ["React", "CSS", "Chart.js"],
  //   github: "https://github.com/victorcodess/weather-forecast-website",
  //   demo: "https://sky-watch.vercel.app/",
  //   image: require(".//../../public/projects/skywatch-flip.png"),
  //   available: true,
  // },
  // {
  //   id: 4,
  //   name: "Alpaca Image Generator",
  //   description:
  //     "An image generator website that allows users to generate, combine, and download images.",
  //   technologies: ["React", "CSS", "Merge Images"],
  //   github: "https://github.com/victorcodess/alpaca-image-generator",
  //   demo: "http://alpaca-image-generator-beta.vercel.app",
  //   image: require(".//../../public/projects/alpaca-flip.png"),
  //   available: true,
  // },

  // {
  //   id: 5,
  //   name: "Link Shortener",
  //   description:
  //     "A website that reduces the length of your URL using Bit.ly's API",
  //   technologies: ["JavaScript", "CSS", "Bit.ly's API"],
  //   github: "https://github.com/victorcodess/url-shortener",
  //   demo: "https://url-shortener-nine-delta.vercel.app",
  //   image: require(".//../../public/projects/shortener-new.webp"),
  //   available: true,
  // },
  // {
  //   id: 6,
  //   name: "Carpooling Service",
  //   description:
  //     "TMTM helps Covenant University students find fellow students who are headed to the same location, so they can share a ride and split the cost.",
  //   technologies: ["Material UI", "React", "Formik"],
  //   github: "https://github.com/victorcodess/carpooling-service",
  //   demo: "",
  //   image: require(".//../../public/projects/carpool-new.webp"),
  //   available: false,
  // },
  // {
  //   id: 7,
  //   name: "MLSC.ng",
  //   description:
  //     "This is platform for Microsoft Learn Student Ambassadors to shorten links, append their sharing IDs and generate event certificates.",
  //   technologies: ["Next.js", "Next Auth", "Tailwind CSS"],
  //   github: "https://github.com/msp-nigeria/mlsc.ng-frontend",
  //   demo: "",
  //   image: require(".//../../public/projects/mlsc.png"),
  //   available: false,
  // },
];

export const designProjects = [
  {
    id: 1,
    name: "Hebron Statup Lab Website",
    description:
      "SkyWatch is a convenient and user-friendly tool that allows you to quickly and easily check the current.",
    technologies: ["UX Research", "UI Design", "Prototyping"],
    github: "",
    demo: "",
    image: "/_next/image?url=%2F..%2Fpublic%2Fprojects%2Fhsl.webp&w=1920&q=75",
    available: false,
  },
  {
    id: 2,
    name: "RAGS Scrubs Website",
    description:
      "An image generator website that allows users to generate, combine, and download images.",
    technologies: ["UX Research", "UI Design", "Prototyping"],
    github: "",
    demo: "",
    image: "/_next/image?url=%2F..%2Fpublic%2Fprojects%2Frags.webp&w=1920&q=75",
    available: false,
  },
  {
    id: 3,
    name: "Crown Branding Agency Website",
    description:
      "A website that reduces the length of your URL using Bit.ly's API",
    technologies: ["UX Research", "UI Design", "Prototyping"],
    github: "",
    demo: "",
    image:
      "/_next/image?url=%2F..%2Fpublic%2Fprojects%2Fcrown.webp&w=1920&q=75",
    available: false,
  },
  {
    id: 4,
    name: "Titi Mobile App",
    description:
      "TMTM helps you find people who are headed to the same location as you, so you can share a ride and split the cost with them.",
    technologies: ["UX Research", "UI Design", "Prototyping"],
    github: "",
    demo: "",
    image: "/_next/image?url=%2F..%2Fpublic%2Fprojects%2Ftiti.webp&w=1920&q=75",
    available: false,
  },
];
