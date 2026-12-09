/* =====================================================================
   YOUR WEBSITE CONTENT
   ---------------------------------------------------------------------
   This is the ONLY file you need to edit. Everything on the website
   comes from here. The site is one scrolling page; the sidebar links
   jump to each section below.

   Three rules that keep the site from breaking:
     1. Only change the text INSIDE the quotes "like this".
     2. Every item in a list ends with a comma  },
     3. To add an item, copy a whole block from {  to  },  and paste it.
        To remove one, delete the whole block from {  to  },

   Text formatting you can use inside any quotes:
     **bold words**                     ->  bold words
     *italic words*                     ->  italic words
     [link text](https://example.com)   ->  a clickable link

   Pictures and files:
     - Pictures go in the "images" folder, PDFs in the "files" folder.
     - Pictures marked "PLACEHOLDER" say what would look good there.
       Easiest swap: upload your picture with the SAME file name
       (e.g. profile.jpg) and nothing here needs to change.

   If the page goes blank after an edit, you most likely deleted a
   quote mark, a comma, or a bracket. Undo your last change and retry.
   ===================================================================== */

window.SITE = {

  /* ===== 1. ABOUT YOU (sidebar + top of the page) ===== */
  name: "Nahyun (Lena) Lee",
  title: "UX Researcher · Ph.D. Student in Information Sciences and Technology",
  affiliation: "College of IST · Penn State University",
  location: "State College, PA",
  photo: "images/profile.jpg",     // PLACEHOLDER: your headshot (square)
  banner: "images/banner.jpg",     // PLACEHOLDER: wide banner, about 1600 × 400
  cv: "files/cv.pdf",              // upload your CV as files/cv.pdf. Leave "" to hide the CV button.

  // Your name as it appears in author lists. It is shown in bold there.
  authorName: "Lee, N.",

  // Your bio. Each set of quotes is one paragraph.
  bio: [
    "I'm a **UX researcher** and Ph.D. student at Penn State's [College of Information Sciences and Technology](https://ist.psu.edu). I study how people understand, trust, and make decisions with technology, and I turn what I find into practical design recommendations.",
    "Over 5+ years of hands-on user research, I've run controlled experiments from laboratory to online settings, large online surveys, and usability evaluations across three areas: **AI transparency** (how people read and act on \"AI-generated\" labels), **usable security**, and **automotive interfaces** such as head-up displays.",
    "Before Penn State, I earned my M.S. in Behavioral and Cognitive Neuroscience at **Korea University**, where I worked as a researcher studying human spatial cognition and decision-making. I'm a native Korean speaker, fluent in English, and have worked as a professional Korean–English interpreter."
  ],

  /* ===== 2. LINKS (sidebar icons + Contact) =====
     Leave a link as "" to hide its icon. */
  links: {
    email: "nbl5304@psu.edu",
    linkedin: "https://www.linkedin.com/in/lena-n-lee",
    scholar: "https://scholar.google.com/citations?user=q0u69J4AAAAJ&hl=en",
    github: "https://github.com/nahyunli",
    instagram: ""                  // add your Instagram link here to show it in More
  },

  /* ===== 3. NEWS (newest first) ===== */
  news: [
    { date: "Nov 2026",  text: "Gave a guest lecture on **human-centered design principles** in Penn State's undergraduate UX prototyping course." },
    { date: "May 2026",  text: "Presented a poster on multimodal AI as a driving assistant at **IndustryXchange 2026**." },
    { date: "2026",      text: "Joined the Artifact Evaluation Committee for **USENIX VehicleSec 2026**." },
    { date: "2025",      text: "Mouse-tracking study published in *Cognition*. [Read it](https://doi.org/10.1016/j.cognition.2025.106259)." },
    { date: "Aug 2024",  text: "Received the **Robert W. Graham Endowed Graduate Fellowship** at Penn State." },
    { date: "Aug 2024",  text: "Started my Ph.D. at the College of IST, **Penn State University**." },
    { date: "2024",      text: "Head-up display study published in *Human Factors*. [Read it](https://doi.org/10.1177/00187208231181496)." },
  ], 

  /* ===== 4. PUBLICATIONS (newest first) =====
     summary -> one plain-language line for non-academic readers ("" to hide)
     image   -> optional picture. Leave "" for none. */
  publications: [
    {
      title: "Spatiotemporal dynamics of mouse tracking reveal general and selective control mechanisms of the congruency sequence effect in Simon tasks",
      authors: "Kim, M. J., Lim, C. E., Rheem, H., Lee, N., & Cho, Y. S.",
      venue: "Cognition, 264, 106259",
      year: "2025",
      summary: "Tracking cursor movement moment by moment shows how people adjust their decisions after a confusing trial.",
      image: "images/pub-cognition-2025.jpg",
      links: [
        { label: "Paper", url: "https://doi.org/10.1016/j.cognition.2025.106259" }
      ]
    },
    {
      title: "Visual complexity of head-up display in automobiles modulates attentional tunneling",
      authors: "Lee, J.*, Lee, N.*, Ju, J.*, Chae, J., Park, J., Ryu, H. S., & Cho, Y. S. (*co-first authors)",
      venue: "Human Factors, 66(7), 1879–1892",
      year: "2024",
      summary: "Busier in-car head-up displays narrow drivers' attention, so simpler HUD layouts support safer driving.",
      image: "images/pub-hf-2024.jpg",
      links: [
        { label: "Paper", url: "https://doi.org/10.1177/00187208231181496" }
      ]
    },
    {
      title: "Investigating the nature of spatial codes for different modes of Simon tasks: Evidence from congruency sequence effects and delta functions",
      authors: "Lee, N., & Cho, Y. S.",
      venue: "Journal of Experimental Psychology: Human Perception and Performance, 50(8), 819–841",
      year: "2024",
      summary: "People process visual direction cues (like arrows) differently from verbal ones (like the word \"left\"), and each shapes their responses in its own way.",
      image: "images/pub-jephpp-2024.jpg",
      links: [
        { label: "Paper", url: "https://doi.org/10.1037/xhp0001220" }
      ]
    },
  ],

  /* ===== 5. WORK (newest first) ===== */
  work: [
    {
      role: "Graduate Research Assistant",
      org: "College of Information Sciences and Technology, Penn State University (Advisor: Aiping Xiong)",
      location: "University Park, PA",
      start: "Aug 2024",
      end: "Present",
      points: [
        "Evaluated AI-content disclosure features from Meta, Google, and TikTok, measuring how users understand, trust, and act on the labels.",
        "Designed and ran online experiments and surveys with ~900 social-media users on how people label, perceive, and respond to AI-generated images.",
        "Built a benchmark testing how well multimodal AI models interpret U.S. road signs and reason spatially as driving assistants.",
        "Developing frameworks to evaluate how people delegate decisions and control to AI agents."
      ]
    },
    {
      role: "Graduate Teaching Assistant",
      org: "Emerging Issues and Technologies: Prototyping for User Experience, Penn State University",
      location: "University Park, PA",
      start: "Fall 2026",
      end: "",
      points: [
        "Guest-lectured on human-centered design principles in an undergraduate UX prototyping course."
      ]
    },
    {
      role: "Full-Time Researcher",
      org: "Behavioral Science Center, Korea University",
      location: "Seoul, Korea",
      start: "Mar 2023",
      end: "Jul 2024",
      points: [
        "Led collection and analysis of cursor-movement (mouse-tracking) data, extracting trajectory features that reveal users' moment-to-moment decision processes.",
        "Analysis contributed to a peer-reviewed publication in *Cognition* (2025)."
      ]
    },
    {
      role: "Graduate Research Assistant",
      org: "Human Performance Lab, School of Psychology, Korea University",
      location: "Seoul, Korea",
      start: "Mar 2021",
      end: "Feb 2023",
      points: [
        "Led a driving-simulator study on how head-up display complexity and layout affect driver attention and performance; produced design implications for automotive HUDs, published in *Human Factors* (2024).",
        "Designed and ran behavioral experiments with ~300 participants (MATLAB), showing how people process visual vs. verbal spatial cues and how each shapes their responses."
      ]
    },
    {
      role: "Teaching Assistant & Research Methods Workshop Facilitator",
      org: "Korea University",
      location: "Seoul, Korea",
      start: "Mar 2021",
      end: "Jun 2024",
      points: [
        "TA and small-group tutor for *Attention and Response Selection*, taught entirely in English (Spring 2021, 2022): led experiment lab sessions and coached teams, including international students, through research proposals and posters. Students I mentored went on to submit their research to a conference poster session.",
        "TA for *Foundations of Psychology*, a ~150-student lecture course (Spring 2021): handled grading and exam proctoring.",
        "TA for *User Experience and Psychology*.",
        "Trained undergraduate researchers in experiment design and data analysis through quarterly workshops."
      ]
    },
    {
      role: "Bilingual Communications Coordinator & Interpreter",
      org: "Curtiss-Wright Corporation / Farris",
      location: "Remote (Seoul, Korea)",
      start: "Aug 2020",
      end: "Apr 2024",
      points: [
        "Interpreted Korean–English strategic meetings and B2B negotiations; translated contracts and technical reports."
      ]
    },
  ],

  /* ===== 6. EDUCATION (shown under Work, newest first) ===== */
  education: [
    { degree: "Ph.D., Information Sciences and Technology", detail: "Privacy and Cybersecurity Informatics", school: "The Pennsylvania State University", dates: "2024 – Present" },
    { degree: "M.S., Behavioral and Cognitive Neuroscience", detail: "School of Psychology", school: "Korea University", dates: "2021 – 2023" },
    { degree: "B.A., Psychology; B.A., Public Governance", detail: "School of Interdisciplinary Studies", school: "Korea University", dates: "2016 – 2021" },
    { degree: "Exchange Student", detail: "Milan, Italy", school: "Università Cattolica del Sacro Cuore", dates: "Fall 2018" },
  ],

  /* ===== 7. PROJECTS (bigger research projects) ===== */
  projects: [
    {
      title: "How people read and act on \"AI-generated\" labels",
      date: "2024 – Present",
      description: "Evaluated the AI-content disclosure features used by Meta, Google, and TikTok, then ran online experiments and surveys with ~900 social-media users to see how people decide to label their own images and how others perceive and respond to those labels.",
      image: "images/proj-ai-labels.jpg",
      tags: ["User studies", "Survey design", "Human–AI interaction", "Usable security"],
      links: []
    },
    {
      title: "Can multimodal AI guide drivers? A road-sign benchmark",
      date: "2024 – Present",
      description: "Built a benchmark that tests how well multimodal large language models interpret arrow-based U.S. road signs and reason about space, a first step toward judging whether they're ready to act as driving assistants. Presented at IndustryXchange 2026.",
      image: "images/proj-mllm-roadsigns.jpg",
      tags: ["AI evaluation", "Driving assistance", "Benchmarking"],
      links: []
    },
    {
      title: "Delegating decisions to AI agents",
      date: "2024 – Present",
      description: "Developing evaluation frameworks for how people hand off decisions and control to AI agents, and when they choose to keep that control for themselves.",
      image: "images/proj-agency.jpg",
      tags: ["Human–AI interaction", "Framework design"],
      links: []
    },
    {
      title: "Head-up display visual complexity and driver attention",
      date: "2021 – 2023",
      description: "Led a driving-simulator study comparing head-up displays of different visual complexity and layout. Busier displays narrowed drivers' attention, which led to concrete design recommendations for automotive HUDs. Published in *Human Factors* (2024).",
      image: "images/proj-hud.jpg",
      tags: ["Human factors", "Automotive HMI", "Experimental design"],
      links: [
        { label: "Paper", url: "https://doi.org/10.1177/00187208231181496" }
      ]
    },
    {
      title: "Reading decisions from cursor movement",
      date: "2023 – 2024",
      description: "Led mouse-tracking data collection and extracted trajectory features that show how people's decisions unfold moment by moment, not just where they end up. Contributed to a paper in *Cognition* (2025).",
      image: "images/proj-mousetracking.jpg",
      tags: ["Behavioral analytics", "Interaction tracking"],
      links: [
        { label: "Paper", url: "https://doi.org/10.1016/j.cognition.2025.106259" }
      ]
    },
    {
      title: "Visual vs. verbal direction cues",
      date: "2021 – 2023",
      description: "Designed and ran behavioral experiments with ~300 participants comparing how people respond to spatial cues shown as locations, arrows, or words. Published in the *Journal of Experimental Psychology: Human Perception and Performance* (2024).",
      image: "",
      tags: ["Experimental design", "MATLAB", "Cognition"],
      links: [
        { label: "Paper", url: "https://doi.org/10.1037/xhp0001220" }
      ]
    },
  ],

  /* ===== 8. TALKS & POSTERS (in Projects, newest first) =====
     HOW TO ADD A FILE TO ONE:
       a) Export your slides or poster as a PDF (or a poster as .jpg/.png).
       b) Upload it into the "files" folder.
       c) Set file: "files/your-file.pdf" on that block.
     type must be "Talk" or "Poster". Leave file: "" if you have no file. */
  talks: [
    { type: "Poster", title: "Can MLLMs Lead The Way? Evaluating MLLM Performance as Driving Assistant for Arrow-based Road Sign Comprehension", event: "IndustryXchange 2026", location: "University Park, PA", date: "2026", file: "files/poster-6.pdf" },
    { type: "Poster", title: "Diametrical Response Layout in Mouse-Tracking Method for Spatiotemporal Divergence of the Simon Effects", event: "OPAM 32", location: "New York, NY", date: "2024", file: "files/poster-5.pdf" },
    { type: "Poster", title: "High-Frequency Stimulus: Enhanced Cognitive Control or Mere Habitual Facilitation?", event: "64th Annual Meeting of the Psychonomic Society", location: "San Francisco, CA", date: "2023", file: "files/poster-4.pdf" },
    { type: "Poster", title: "Different Patterns of the Delta Function in Mouse-Tracking Measures: The Location-, Arrow-, and Word-based Simon Tasks", event: "63rd Annual Meeting of the Psychonomic Society", location: "Boston, MA", date: "2022", file: "files/poster-3.pdf" },
    { type: "Poster", title: "Simple is the Best!: Visual Complexity of Head-Up Display Modulates Driving Performance", event: "Applied Human Factors and Ergonomics Conference", location: "New York, NY", date: "2022", file: "files/poster-2.pdf" },
    { type: "Talk",   title: "Simple is the Best!: Visual Complexity of Head-Up Display Modulates Driving Performance", event: "Korean Society for Cognitive and Biological Psychology (Award for Excellent Academic Talk)", location: "Virtual", date: "2022", file: "" },
    { type: "Poster", title: "Cognitive Control in Location- and Arrow-based Simon Tasks", event: "62nd Annual Meeting of the Psychonomic Society", location: "Virtual", date: "2021", file: "files/poster-1.pdf" },
    { type: "Talk",   title: "Cognitive Control in Different Modes of Task-irrelevant Spatial Information", event: "Korean Society for Cognitive and Biological Psychology", location: "Virtual", date: "2021", file: "" },
  ],

  /* ===== 9. PORTFOLIO (picture grid of smaller things) =====
     The pictures are PLACEHOLDERS that say what would look good.
     link is optional: leave "" and clicking the picture just enlarges it. */
  // portfolio: [
  //   { title: "Guest lecture: human-centered design", caption: "Undergraduate UX prototyping course, Penn State.", date: "Fall 2026", image: "images/portfolio-1.jpg", link: "" },
  //   { title: "IndustryXchange poster",              caption: "Evaluating multimodal AI as a driving assistant.", date: "2026", image: "images/portfolio-2.jpg", link: "" },
  //   { title: "KGSA events",                         caption: "Vice President, Korean Graduate Student Association at Penn State.", date: "2026", image: "images/portfolio-4.jpg", link: "" },
  //   // { title: "Study materials",                     caption: "A survey or experiment interface I designed.", date: "2025", image: "images/portfolio-6.jpg", link: "" },
  // ],

  /* ===== 10. MORE (awards, service, activities, photo gallery) ===== */
  more: {
    intro: "Outside of research, here's what keeps me busy. (Sample text: replace with a sentence about yourself.)",

    awards: [
      { year: "2024", text: "Robert W. Graham Endowed Graduate Fellowship, Penn State University ($3,000)" },
      { year: "2021 – 2023", text: "Brain Korea 21 Scholarship for Graduate Researchers, Ministry of Education, Korea" },
      { year: "2022", text: "Award for Excellent Academic Talk, Korean Society for Cognitive and Biological Psychology" },
      { year: "2021", text: "Award of Excellence and Research Challenger Program Scholarship, Korea University" },
    ],

    service: [
      { year: "2026",           text: "Artifact Evaluation Committee, USENIX Vehicle Security and Privacy (VehicleSec)" },
      { year: "2026 – Present", text: "Vice President, Korean Graduate Student Association, Penn State" },
      { year: "2024 – Present", text: "Affiliate, Center for Socially Responsible Artificial Intelligence, Penn State" },
      { year: "Dec 2025",       text: "Pro bono Korean–English interpreter, Ministry of Justice, Republic of Korea" },
    ],

    // activities: [
    //   { name: "Tennis",      text: "Sample: a line about how you play or how long." },
    //   { name: "Art museums", text: "Sample: a favorite museum or gallery." },
    //   { name: "Cello",       text: "Sample: what you like to play." },
    //   { name: "Travel",      text: "Sample: a favorite place you've been." },
    // ],

    // Photo gallery. Click a photo to enlarge it. Any picture shape works.
    gallery: [
      { image: "images/gallery-1.jpg", caption: "Master Graduation at Korea University. 2024" },
      // { image: "images/gallery-2.jpg", caption: "Sample caption" },
      // { image: "images/gallery-3.jpg", caption: "Sample caption" },
      // { image: "images/gallery-4.jpg", caption: "Sample caption" },
      // { image: "images/gallery-5.jpg", caption: "Sample caption" },
      // { image: "images/gallery-6.jpg", caption: "Sample caption" },
    ]
  },

  /* ===== 11. CONTACT ===== */
  contact: {
    note: "I'm always happy to talk about user research, human–AI interaction, or opportunities to collaborate. Email is the best way to reach me.",
    office: "Eric J. Barron Innovation Hub, Penn State University",                    // e.g. "Westgate Building, Penn State University". Leave "" to hide.
    address: "123 S Burrowes St, State College, PA 16801"
  },
};
