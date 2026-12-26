export const profile = {
  name: "Abhishek Kumar",
  title: "Senior Consultant | Senior Frontend Engineer | React.js & Next.js Specialist",
  company: "Deloitte Touche Tohmatsu India LLP",
  location: "Noida, India",
  tagline: "Building scalable digital experiences with React, Next.js and modern frontend technologies.",
  bio: "Results-driven Senior Frontend Engineer with about 8 years of experience building responsive, scalable, user-centred applications across telecom, automotive, banking, digital services and enterprise SaaS. I enjoy hard frontend problems, maintainable architecture, performance and user experience.",
  email: "abhishekmebhargaw@gmail.com",
  linkedin: "https://linkedin.com/in/abhishek-kumar-129b61158",
  github: "https://github.com/K-Abhishek14",
  resume: "/resume/Abhishek-Kumar-Resume.pdf",
};
export const skills: Record<string, string[]> = {
  Frontend: ["React.js", "Next.js", "JavaScript ES6+", "TypeScript", "HTML5", "CSS3", "Responsive design"],
  State: ["Redux", "Redux Toolkit"],
  UI: ["Material UI", "Bootstrap 5"], // add "Tailwind CSS" once confirmed
  API: ["REST integration", "Authentication", "Keycloak JS"],
  "CMS and enterprise": ["Strapi", "Adobe Experience Manager"],
  Quality: ["Jest", "SonarQube"],
  Tools: ["Git", "GitHub", "Jira", "Postman"],
};
export const highlighted = ["React.js", "Next.js", "Redux", "TypeScript", "JavaScript ES6+"];
export const expertise = ["Frontend architecture", "Component-based development", "Reusable component libraries", "Performance", "Cross-browser compatibility", "Enterprise applications", "Agile and Scrum"];
export const experience = [
  { company: "Deloitte Touche Tohmatsu India LLP", mark: "D", role: "Senior Consultant", dates: "January 2026 to present", text: "Senior frontend engineering, enterprise application development, problem solving and scalable solutions.", stack: "" },
  { company: "Tech Mahindra", mark: "TM", role: "UI Developer", dates: "May 2023 to December 2025", text: "Frontend development for web applications.", stack: "React, Redux, Redux Toolkit, JavaScript, HTML5, CSS3, Jest, Strapi, Keycloak, AEM UI, Git, Jira" },
  { company: "Publicis Sapient", mark: "PS", role: "Associate Experience Technology L2", dates: "April 2021 to April 2023", text: "Built responsive interfaces and reusable components.", stack: "React, AEM" },
  { company: "Tecnovos Technologies LLP", mark: "T", role: "ReactJS Developer", dates: "September 2020 to April 2021", text: "Turned wireframes and designs into React interfaces.", stack: "React" },
  { company: "Ebsavvy Infotech Pvt. Ltd.", mark: "E", role: "Software Developer Trainee", dates: "May 2018 to September 2020", text: "Built web interfaces, frontend architecture and supporting APIs.", stack: "ActionScript, Flex" },
];
// Set visible: true only after you confirm you may name the client.
export const projects = [
  { visible: false, name: "Proximus", industry: "Telecom and digital services", about: "Digital services platform.", stack: "React, Redux Toolkit, Strapi, Keycloak, Bluemarble APIs", role: "Frontend, state management, API integration and enterprise interfaces.", url: "" },
  { visible: false, name: "M1 Singapore", industry: "Telecom", about: "Platform for mobile, fixed-line and fibre services.", stack: "React and related technologies", role: "", url: "https://www.m1.com.sg/" },
  { visible: false, name: "Stellantis", industry: "Automotive and mobility", about: "Automotive web experience.", stack: "HTML, CSS, JavaScript, React, AEM", role: "", url: "https://www.fcacountryfinder.com/" },
  { visible: false, name: "Spark Business Account", industry: "Banking", about: "Web business banking solution associated with Aishwarya Syndicate Co-operative Credit Society Ltd.", stack: "HTML, CSS, JavaScript", role: "", url: "" },
  { visible: false, name: "FlexWork Platform", industry: "Enterprise SaaS", about: "Workforce platform with candidate, employer, admin, agent, trainer and panel applications, permissions, profiles and jobs.", stack: "React, TypeScript, React Router, Material UI, Vite, TanStack Query, Redux, Keycloak, Sass, Swiper, pnpm", role: "", url: "" },
];
export const education = "Bachelor of Engineering, Mechanical Engineering. Visvesvaraya Technological University, Karnataka, 2010 to 2014.";
