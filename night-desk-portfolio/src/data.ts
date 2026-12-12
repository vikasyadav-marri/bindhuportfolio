/** Portfolio content, based only on the newly supplied resume. */
export const profile = {
  name: "Allu Himabindu", first: "Himabindu", role: "BCA Student",
  stack: ["HTML", "Python", "Cybersecurity", "Machine Learning", "Generative AI"],
  location: "Vizianagaram, Andhra Pradesh", timezone: "Asia/Kolkata", timezoneLabel: "IST",
  intro: "Motivated BCA student interested in communication, problem-solving and interpersonal skills. Eager to learn, adapt to a professional environment and contribute positively.",
  links: { linkedin: "https://www.linkedin.com/in/allu-himabindu-09a252395", github: "", email: "himabindullu27@gmail.com", resume: "/resume.pdf" },
};
export const site = { url: "https://your-site.example.com", title: "Allu Himabindu · BCA Student", description: "Portfolio of Allu Himabindu, BCA student in Vizianagaram, Andhra Pradesh." };
export const signature = { text: "Himabindu" };
export const copy = {
 status:"BCA Student", headline:"Curious about technology. Ready to keep learning.",
 work:{heading:"Projects and learning",intro:"Academic projects and training from my BCA journey."},
 projects:{heading:"Learning by doing.",moreTitle:"Areas of interest"}, roadmapHeading:"My learning journey.",skillsHeading:"Courses and strengths.",
 contactIntro:"Explore my resume, connect on LinkedIn, or reach me by email.",deskNote:"BCA student · Open to learning opportunities",deskNoteSmall:"Vizianagaram · Andhra Pradesh",photoCaption:"Vizianagaram, India",year:"2026"
};
export const about = {
 paragraphs:["I am pursuing a Bachelor of Computer Applications at Aditya Degree College, Vizianagaram. My interests include communication, problem-solving and learning new technologies.","I have explored online OP appointment booking and social media security through academic projects, and completed short-term MERN stack training. I am currently pursuing Generative AI training."],
 values:["Quick to learn new concepts and technologies.","Able to work independently and in a team.","Good time management and task completion.","Open to feedback and continuous improvement."], award:""
};
export const screenCode={shipped:[{key:"focus",value:"Always learning"},{key:"study",value:"BCA · 2024–"},{key:"interest",value:"Generative AI"}]};
export const metrics: {value:string;label:string}[]=[];
export type CaseStudy={id:string;tag:string;title:string;summary:string;problem:string;approach:string[];result:{value:string;label:string}[];stack:string[];diagram:{label:string;kind:"in"|"aws"|"ai"|"db"|"out"}[]};
export const caseStudies:CaseStudy[]=[
 {id:"op-booking",tag:"Academic project",title:"Medical OP booking process",summary:"Explored the steps involved in booking an outpatient appointment online.",problem:"Understanding the information and steps patients need to book an OP appointment.",approach:["Mapped patient details and department selection","Reviewed appointment scheduling and booking confirmation"],result:[],stack:["Healthcare workflows"],diagram:[{label:"Patient details",kind:"in"},{label:"Department",kind:"aws"},{label:"Schedule",kind:"db"},{label:"Confirmation",kind:"out"}]},
 {id:"social-security",tag:"Cybersecurity learning",title:"Social media security",summary:"Learned practical ways to protect social media accounts and online privacy.",problem:"Social accounts can be exposed through weak passwords and suspicious links.",approach:["Use strong passwords and two-factor authentication","Identify suspicious links and protect online privacy"],result:[],stack:["Cybersecurity","Online privacy"],diagram:[{label:"Account",kind:"in"},{label:"Strong password",kind:"aws"},{label:"2FA",kind:"ai"},{label:"Safer account",kind:"out"}]}
];
export const experience=[
 {role:"Bachelor of Computer Applications (BCA)",company:"Aditya Degree College",period:"2024 – Present",place:"Vizianagaram",points:["Currently pursuing a Bachelor of Computer Applications."]},
 {role:"Board of Intermediate Education",company:"SR Junior College",period:"2022 – 2024",place:"Vizag",points:["Intermediate education."]},
 {role:"Board of Secondary Education",company:"KGBV",period:"2021 – 2022",place:"Vizianagaram",points:["Secondary education."]},
 {role:"MERN Stack (Academic Short-Term)",company:"Academic internship",period:"Completed",place:"",points:["Completed short-term academic internship focused on MERN stack development."]},
 {role:"Generative AI training",company:"Ongoing",period:"Current",place:"",points:["Currently pursuing training in Generative AI."]}
];
export type Project={title:string;tag:string;description:string;stack:string[];repo:string;live:string;image:string};
export const projects:Project[]=[];
export const bookCovers:Record<string,{title:string;sub:string;color:string}>={resume:{title:"Allu Himabindu",sub:"BCA Student",color:"#1c2a5c"},about:{title:"About me",sub:"My background",color:"#22396e"},work:{title:"Academic work",sub:"Projects and learning",color:"#8a6420"},projects:{title:"Interests",sub:"Areas I explore",color:"#7a2a22"},journey:{title:"My journey",sub:"Education and training",color:"#1f4a5e"},skills:{title:"Skills",sub:"Courses and strengths",color:"#6b2433"},contact:{title:"Contact",sub:"Get in touch",color:"#8f5a1e"}};
export const journey=[
 {year:"2021–2022",title:"Secondary education",place:"KGBV, Vizianagaram",text:"Board of Secondary Education.",tag:"Education"},
 {year:"2022–2024",title:"Intermediate education",place:"SR Junior College, Vizag",text:"Board of Intermediate Education.",tag:"Education"},
 {year:"2024–Present",title:"Bachelor of Computer Applications",place:"Aditya Degree College, Vizianagaram",text:"Currently pursuing BCA.",tag:"Education"},
 {year:"Completed",title:"MERN stack internship",place:"Academic short-term",text:"Short-term academic internship focused on MERN stack development.",tag:"Training"},
 {year:"Ongoing",title:"Generative AI training",place:"Training",text:"Currently pursuing Generative AI training.",tag:"Learning"}
];
export const moreRepos: {name:string;note:string}[]=[];
export const skills=[
 {group:"Certifications & courses",items:["Cisco Networking Academy: HTML, Python","Coursera: Cybersecurity, Machine Learning","MePro Pearson: English Communication"]},
 {group:"Core strengths",items:["Quick learner","Independent and team collaboration","Time management","Open to feedback and continuous improvement"]},
 {group:"Current learning",items:["Generative AI","MERN stack development"]}
];


