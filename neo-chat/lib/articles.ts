export type Example = { title: string; text: string };

export type Section = {
  h: string;
  p: string[]; // text may hold [label](/path-or-https-url) links
  list?: string[]; // numbered, practical steps
  flow?: { title: string; steps: string[] }; // simple left-to-right diagram
  table?: { caption: string; head: string[]; rows: string[][] };
  example?: Example | Example[]; // worked example box(es)
  download?: { label: string; href: string; note: string }; // editable file in /public/downloads
  after?: string[]; // paragraphs shown after the list, table and examples
};

export type Article = {
  slug: string;
  title: string;
  description: string;
  date: string; // YYYY-MM-DD
  minutes: number;
  updated: string; // YYYY-MM-DD, last time the sources were re-opened and compared
  sections: Section[];
  sources: { t: string; u: string }[];
  related?: { slug: string; why: string }[];
};

export const AUTHOR = "MUHAMMAD.HASSAN";

import { MORE } from "./articles-more";

const UPDATED = "2026-12-27";

const BASE: Article[] = [
  {
    slug: "how-to-write-a-good-cv",
    title: "How to Write a Good CV: A Simple Step-by-Step Guide",
    description: "A practical guide to writing a CV that gets read: what to include, how to turn duties into results, an editable template, and why you must follow local employer rules.",
    date: "2026-12-06",
    updated: UPDATED,
    minutes: 7,
    sections: [
      { h: "Start with one clear target", p: [
        "A CV is not your life story. It answers one question for the reader: should we talk to this person? Before you write a line, copy the job advert (or the course description) into a note and underline the skills it asks for. Those underlined words decide what goes at the top of your CV.",
        "If you apply for different kinds of roles, keep one master CV with everything, and make a short copy for each application that keeps only the lines that match the advert." ] },
      { h: "The parts every CV needs", p: [
        "There is no single official format. Government and university careers services describe the same building blocks, and you can adapt the order to your strengths:" ],
        list: [
          "Contact details: name, phone, a professional email address (a version of your real name works best) and your city.",
          "A two or three line profile: who you are, your strongest skills, and the role you want.",
          "Experience or projects, newest first. If you have little work history, lead with education and projects, then add volunteering, internships and class work.",
          "Education: course, institution and year.",
          "Skills: only the ones you can really demonstrate, written the way the advert words them.",
        ],
        download: {
          label: "Download the editable CV template (Word, .docx)",
          href: "/downloads/cv-template.docx",
          note: "A plain, single-column layout with no tables or text boxes. Replace the [bracketed] text with your own details and delete what you do not need.",
        } },
      { h: "Describe results, not just duties", p: [
        "A list of duties tells the reader what your job title already says. A result tells them what you were able to do. Wherever you can, add a number: how many people, how much time saved, how much sold. If you do not have exact figures, an honest estimate marked with \"about\" is better than nothing, but never invent one, because interviewers ask about every line.",
        "Start each point with a verb such as led, built, organised, reduced or taught, and keep it to one or two lines. Careers services such as Prospects also recommend active verbs like \"created\", \"analysed\" and \"devised\"." ],
        example: {
          title: "Before and after (illustrative figures)",
          text: "Before: \"Responsible for social media.\"\nAfter: \"Posted three times a week on the shop's Instagram page and grew followers from about 400 to 900 in six months.\"\n\nThe numbers here are invented to show the pattern. They are not a real person's results: use your own true figures. The second version says what you did, how often, and what changed, and it is easy to check, which makes it more believable.",
        } },
      { h: "Keep it short and easy to scan", p: [
        "Careers services in the UK commonly advise two pages at most: Prospects says no longer than two A4 pages, with shorter CVs for part-time jobs and longer ones for academic roles, and the University of Sheffield says one side is fine for most part-time jobs. Use one clean font, normal margins and plain headings such as Experience, Education and Skills.",
        "Many employers use software (an applicant tracking system, or ATS) to sort applications. One US university career service notes that such systems convert a CV to plain text and may not read tables, text boxes, pictures or graphs. Systems differ, so keep the layout plain. A simple test from another university: paste your CV into a plain-text document and check that nothing is missing or out of order." ] },
      { h: "Follow the employer's local rules", p: [
        "CV customs differ between countries and industries. The advice cited here comes mainly from UK government and university careers services, and the University of Sheffield says its CV advice is aimed at the UK jobs market. In some places employers expect details such as a photo or date of birth; in others they discourage them. The safest rule is to follow the advert's instructions and the usual practice in the country and field where you are applying, and to ask a local careers adviser or teacher if you are unsure." ] },
      { h: "Check it like a stranger would", p: [
        "Read it aloud, then ask someone else to read it for ten seconds and tell you what they remember. If they cannot say what job you want, rewrite the profile. Check that dates add up, that names and spellings are correct, and that every claim is true.",
        "An AI assistant can suggest tighter wording or ask you interview-style questions about your experience: try it in our [chat](/chat), or read our guide on [writing better AI prompts](/guides/how-to-write-better-ai-prompts). Treat its text as a draft: keep the facts yours and the voice your own. When you send the CV by email, the [professional email guide](/guides/how-to-write-a-professional-email) shows how to name and attach it." ] },
    ],
    sources: [
      { t: "National Careers Service (UK): How to write a CV", u: "https://nationalcareers.service.gov.uk/careers-advice/cv-sections" },
      { t: "Prospects (UK graduate careers): How to write a CV", u: "https://www.prospects.ac.uk/careers-advice/cvs-and-cover-letters/how-to-write-a-cv" },
      { t: "University of Sheffield Careers: Writing a CV (UK job market)", u: "https://sheffield.ac.uk/careers/support/apply/cv/writing" },
      { t: "University of Missouri-St. Louis Career Services: Resumes and applicant tracking systems", u: "https://www.umsl.edu/career-services/resources/ats.html" },
      { t: "MCPHS Career Development Center: Navigating applicant tracking systems (plain-text test)", u: "https://www.mcphs.edu/academics/career-development-center/job-internship-search/interviewing/navigating-applicant-tracking-systems" },
    ],
    related: [
      { slug: "how-to-write-a-professional-email", why: "Sending your CV by email: subject lines, file names and attachments." },
      { slug: "how-to-write-better-ai-prompts", why: "Ask an AI assistant for sharper wording without losing your own voice." },
      { slug: "how-to-learn-english-faster", why: "A stronger English profile helps when the role needs it." },
    ],
  },
  {
    slug: "how-to-make-a-study-plan",
    title: "How to Make a Study Plan That You Can Actually Follow",
    description: "Build a realistic revision plan using small blocks, self-testing and spaced review, with adaptable examples for different situations.",
    date: "2026-12-06",
    updated: UPDATED,
    minutes: 8,
    sections: [
      { h: "Count the days and list the topics", p: [
        "Start with two numbers: days until the exam, and topics you must cover. Write every topic on one list, then mark each as strong, medium or weak. Weak topics and topics worth many marks get more time. Be honest about how many hours you really have each day, because a plan fails when it assumes more than you will do.",
        "Leave one free day per week as a buffer. Plans never survive contact with real life, and a buffer day means a missed day does not wreck the schedule." ] },
      { h: "Choose methods that research supports", p: [
        "A large review of ten popular study techniques by Dunlosky and colleagues (2013) rated two as having high utility: practice testing (quizzing yourself) and distributed practice (spreading study over time). Rereading, highlighting and summarising were rated low utility on their own.",
        "This matters for planning. It means a good plan is not \"read chapter 4 twice\", it is \"close the book and answer questions on chapter 4, then do it again later\".",
        "A fair warning: research describes what works on average, in the conditions that were studied. It does not promise the same result for every student, so adjust the methods to your subject (a maths topic needs worked problems, a history topic needs retelling the argument) and to how you learn best." ] },
      { h: "What active recall means", p: [
        "Active recall means closing your book and trying to remember what you learned without looking at the answer. You can do it by writing everything you remember, answering past-paper questions, or explaining the topic aloud to an empty chair. It feels harder than rereading, and that effort is what makes it work." ] },
      { h: "Build each study block around testing", p: [
        "In a classic 2006 experiment, Roediger and Karpicke had students either keep restudying a passage or study it once and then recall it from memory. Restudying looked better in a test five minutes later, but a week later the students who had practised recalling remembered more. Getting information out of your memory strengthens it more than reading it again." ],
        list: [
          "Pick one small topic (for example, \"Chapter 4, part 1\").",
          "Study it for 25 to 40 minutes with your phone in another room.",
          "Close the book and write down everything you remember, or answer past-paper questions.",
          "Open the book and mark what you missed. Those gaps are tomorrow's first task.",
        ] },
      { h: "Space your reviews", p: [
        "Spacing means seeing the same material again after a gap rather than cramming it in one sitting. The research supports spacing in general; it does not prove that any exact gap is best. A simple pattern many students find easy to follow is to revisit a topic the next day, then after about a week, then shortly before the exam.",
        "Put those review slots in your calendar when you first plan the topic, otherwise they quietly disappear." ],
        example: {
          title: "A sample week for three exams (an example, not a fixed timetable)",
          text: "Mon: Maths new topic + 10 min recall of Friday's English notes\nTue: Physics new topic + recall Maths\nWed: English new topic + recall Physics\nThu: Past-paper questions on the weakest subject\nFri: Recall all three subjects, 15 minutes each\nSat: One full past paper under time limit, then fix mistakes\nSun: Buffer day and rest\n\nMove, shorten or swap days to fit your own school, work and family commitments.",
        } },
      { h: "Adapt the plan to your situation", p: [
        "The same ideas can be arranged in different ways. These are starting points we suggest, not research results, so change the numbers to match your real day." ],
        table: {
          caption: "Illustrative starting points: adjust to your own timetable",
          head: ["Your situation", "Time you might use", "How to arrange it"],
          rows: [
            ["Exam in four weeks, free afternoons", "2 to 3 hours a day", "One new topic plus one recall block per day; a past paper each weekend; one buffer day."],
            ["Exam in ten days and behind", "3 to 4 hours a day", "Rank topics by marks and weakness; start past papers by day four; review the previous day's gaps first each morning."],
            ["School or work all day", "45 to 90 minutes on weekdays, longer at weekends", "Two short blocks on weekdays (one new, one recall); one subject per block; use weekends for past papers."],
            ["Several exams in one week", "Split by exam date", "Give each subject a slot every day in the last week so none is forgotten; finish the earliest exam's revision first."],
          ],
        },
        after: [
          "Not sure how to fit this around lessons and homework? Our guide on [time management for students](/guides/time-management-for-students) includes a weekly timetable and a printable planner. You can also paste your topic list into the [chat](/chat) and ask for a draft schedule, then edit it yourself." ] },
      { h: "Protect sleep and keep a daily end-note", p: [
        "The US Centers for Disease Control and Prevention (CDC) shows 8 to 10 hours of sleep per 24 hours for ages 13 to 18, a recommendation it attributes to the American Academy of Sleep Medicine. Cutting sleep to fit in more study usually backfires, because tired learners study more slowly and remember less.",
        "At the end of each day, spend two minutes ticking off what you finished and writing tomorrow's first task. It makes starting easy and shows you real progress." ] },
    ],
    sources: [
      { t: "Dunlosky et al. (2013), Improving Students' Learning With Effective Learning Techniques", u: "https://www.psychologicalscience.org/journals/pspi/1529100612453266/" },
      { t: "Roediger & Karpicke (2006), Test-enhanced learning, Psychological Science", u: "https://pubmed.ncbi.nlm.nih.gov/16507066/" },
      { t: "CDC: Sleep and Health, how much sleep students need", u: "https://www.cdc.gov/healthy-schools/sleep/" },
    ],
    related: [
      { slug: "time-management-for-students", why: "A weekly timetable, distraction tips and a printable planner." },
      { slug: "how-to-check-ai-answers", why: "If you use AI to make practice questions, check its facts first." },
      { slug: "how-to-write-better-ai-prompts", why: "Prompts for explaining difficult topics step by step." },
    ],
  },
  {
    slug: "how-to-write-better-ai-prompts",
    title: "How to Ask AI Better Questions and Get Better Answers",
    description: "A six-part prompt template, side-by-side weak and strong examples for study, email and code, and honest limits of prompting.",
    date: "2026-12-06",
    updated: UPDATED,
    minutes: 7,
    sections: [
      { h: "Say what you want and why", p: [
        "An assistant can only work with what you tell it. OpenAI's own prompting guidance advises being specific and detailed about the context, outcome, length, format and style you want. Each detail you add removes a guess the AI would otherwise have to make." ],
        example: {
          title: "Weak and strong version of the same request",
          text: "Weak: \"Write about dogs.\"\nStrong: \"Write a 100-word paragraph on why dogs make good pets, for a class of 10-year-olds. Friendly tone, no difficult words.\"\n\nThe strong prompt fixes the length, audience and tone, so the first answer is usually close to what you need.",
        } },
      { h: "A reusable prompt template", p: [
        "Six short parts cover most requests. You do not need all six every time, but when an answer disappoints, the missing part is usually the reason." ],
        table: {
          caption: "Task + Context + Audience + Format + Length + Tone",
          head: ["Part", "What to say", "Example"],
          rows: [
            ["Task", "The job, as a verb", "Explain, rewrite, compare, plan"],
            ["Context", "What the AI cannot guess", "I am in grade 10 and my exam is on 12 January"],
            ["Audience", "Who will read the result", "My teacher; a friend; a hiring manager"],
            ["Format", "The shape of the answer", "A table, three options, numbered steps"],
            ["Length", "How much", "Under 80 words; one page"],
            ["Tone", "How it should sound", "Polite and formal; friendly; simple English"],
          ],
        },
        example: {
          title: "The template filled in",
          text: "\"Explain (task) how photosynthesis works, because I am revising for a grade 10 biology exam (context). Write for a student who finds science hard (audience). Use five numbered steps and one everyday comparison (format), under 150 words (length), in a friendly, simple tone (tone).\"",
        } },
      { h: "Three more examples: study, email and code", p: [
        "Each example shows a weak prompt, a stronger one and why the stronger one works. Adapt the wording to your situation." ],
        example: [
          {
            title: "Understanding a difficult topic",
            text: "Weak: \"Explain inflation.\"\nStrong: \"Explain inflation to a grade 11 student who has not studied economics. Use one example with prices of bread, then ask me two questions to check I understood.\"\n\nWhy it works: it names the level, asks for a concrete example and makes you practise recall instead of only reading.",
          },
          {
            title: "Writing a professional email",
            text: "Weak: \"Write an email to my teacher.\"\nStrong: \"Write a polite email to my class teacher, Mr Raza, asking for a two-day extension on Assignment 3 because I was ill. Keep it under 100 words, formal tone, and end with thanks.\"\n\nWhy it works: it gives the recipient, the reason, the length and the tone. See the [professional email guide](/guides/how-to-write-a-professional-email) for the structure behind a good email.",
          },
          {
            title: "Creating and improving code",
            text: "Weak: \"Fix my code.\"\nStrong: \"Write a Python function that takes a list of exam marks and returns the average, ignoring empty values. Add comments and three example calls.\"\nThen: \"Here is my function [paste it]. It crashes when the list is empty. Explain why in simple words, then fix it without changing the function name.\"\n\nWhy it works: it states the input, the output, the edge case and what must stay the same. Always run and test the code yourself, and never paste passwords or secret keys.",
          },
        ] },
      { h: "Improve the answer in small steps", p: [
        "Treat the first reply as a draft. Follow-up requests are usually faster than trying to write a perfect prompt first." ],
        list: [
          "\"Make it shorter and keep the second point.\"",
          "\"Use a friendlier tone, like I am writing to a teacher I know well.\"",
          "\"Give me two more options with different openings.\"",
          "\"Which part of this is least certain? Tell me what I should verify.\"",
        ] },
      { h: "What prompting cannot do", p: [
        "A detailed prompt does not guarantee a correct answer. The AI can still misunderstand an instruction, ignore part of it, or state something false in a confident voice. OpenAI's research on hallucinations explains that models can be rewarded for guessing rather than admitting uncertainty. More detail makes a useful answer more likely, but it does not replace checking. Our guide on [checking AI answers](/guides/how-to-check-ai-answers) shows how." ] },
      { h: "Protect your privacy when you prompt", p: [
        "Anything you type into an AI tool is sent to a service that processes it. Data-protection regulators, such as Ireland's Data Protection Commission, note that using AI systems can involve processing of personal data. Do not paste passwords, ID numbers, bank details, medical records or other people's private information. If you need help with a document that contains such details, remove or replace them first (for example, write \"[NAME]\" instead of a real name).",
        "Read our [Privacy Policy](/privacy#information-we-collect) to see what Cheap Mind AI handles when you chat." ] },
      { h: "Use your language, then verify what matters", p: [
        "You can write in English, Urdu or Roman Urdu and ask for the answer in a different language. When something important rests on the answer, such as a date, a figure, health, money or law, treat the reply as a lead to check." ] },
    ],
    sources: [
      { t: "OpenAI Help Center: Best practices for prompt engineering with the OpenAI API", u: "https://help.openai.com/en/articles/6654000-best-practices-for-prompt-engineering-with-the-openai-api" },
      { t: "OpenAI: Why language models hallucinate", u: "https://openai.com/index/why-language-models-hallucinate/" },
      { t: "Data Protection Commission (Ireland): AI, Large Language Models and Data Protection", u: "https://www.dataprotection.ie/en/dpc-guidance/blogs/AI-LLMs-and-Data-Protection" },
    ],
    related: [
      { slug: "how-to-check-ai-answers", why: "What to do after the answer arrives." },
      { slug: "how-to-write-a-professional-email", why: "The email structure behind the prompt example." },
      { slug: "how-to-make-a-study-plan", why: "Use prompts to turn a topic list into a plan you edit yourself." },
    ],
  },
  {
    slug: "how-to-write-instagram-captions",
    title: "How to Write Instagram Captions People Actually Read",
    description: "Practical caption formulas, a first-line checklist and current guidance on hashtags, with examples for different kinds of photos.",
    date: "2026-12-06",
    updated: UPDATED,
    minutes: 5,
    sections: [
      { h: "Win the first line", p: [
        "Instagram shows only the start of a long caption before a \"more\" link, so the first line has to earn the tap. Lead with a feeling, a question or a small surprise, and keep the details for later. The exact cut-off differs between screens, so test by viewing your draft post on your own phone before publishing." ] },
      { h: "Match the photo and your voice", p: [
        "Read the caption aloud. If you would never say it to a friend, rewrite it. A calm landscape suits a quiet line; a group photo suits something playful. English, Urdu and Roman Urdu are all fine, as long as it is the language your followers actually use. Typing in Urdu script? See our [Urdu typing guide](/guides/how-to-type-and-write-urdu-online)." ] },
      { h: "Four formulas to start from", p: [
        "Pick one, write a rough version, then cut every word that does not help." ],
        list: [
          "Story: one or two sentences about what was happening, ending on a detail.",
          "Question: ask something easy to answer in a few words, such as \"Tea or coffee on a day like this?\"",
          "Short line: five words or fewer when the picture says everything.",
          "Tip: share one small thing you learned, such as the best time to visit a place.",
        ] },
      { h: "Examples for different photos", p: [
        "These are original examples to show the idea, not templates to copy word for word." ],
        example: {
          title: "Same idea, three photos",
          text: "Street food stall: \"Ten minutes in the queue. Worth every one.\"\nGraduation photo: \"Four years, one very tired smile.\"\nMountain view: \"Best view of the trip came after the worst part of the climb. Where's your favourite hard-earned view?\"",
        } },
      { h: "Hashtags: what Instagram says now", p: [
        "Instagram's Help Center says you can add hashtags in the caption or in the comments of your post, and that posts on public accounts then appear on the matching hashtag page. Instagram has also been reducing how many hashtags a post can carry: publications report a limit of five per post since December 2025, and some older guides still say 30. Because the rule has changed recently and may change again, treat the app as the final word: it will tell you if you add too many.",
        "Whatever the limit, a few specific tags work better than a wall of tags. Choose tags that describe the photo or place, not popular but unrelated ones." ] },
      { h: "Emojis and honesty", p: [
        "One or two emojis add warmth; too many make a caption hard to read. If you use an AI assistant for ideas, ask for five options in different tones (our guide on [better AI prompts](/guides/how-to-write-better-ai-prompts) shows how) and rewrite your favourite in your own words. Make sure the caption is true, fits the photo, and respects the people in it. You can also try the [AI caption writer](/ai/ai-caption-writer) page." ] },
    ],
    sources: [
      { t: "Instagram Help Center: How do I use hashtags?", u: "https://help.instagram.com/351460621611097" },
    ],
    related: [
      { slug: "how-to-type-and-write-urdu-online", why: "Write captions in Urdu script or Roman Urdu." },
      { slug: "how-ai-image-generators-work", why: "Create pictures with AI, and what to know about ownership." },
      { slug: "how-to-write-better-ai-prompts", why: "Get five caption options in different tones." },
    ],
  },
  {
    slug: "how-to-check-ai-answers",
    title: "How to Check an AI Answer Before You Trust It",
    description: "Why AI sometimes states false things confidently, a worked source comparison, why independent sources matter, and a reusable verification prompt.",
    date: "2026-12-06",
    updated: UPDATED,
    minutes: 7,
    sections: [
      { h: "Why AI sounds sure and is sometimes wrong", p: [
        "Language models write by predicting likely next words. OpenAI's research on this problem (September 2025) argues that models hallucinate partly because standard training and testing reward guessing over admitting uncertainty. It also explains that facts with no pattern behind them, such as a person's birthday, cannot be worked out from patterns in text, so they are a common place for confident errors.",
        "That is why mistakes cluster in small, specific details: dates, numbers, names, quotes and sources that do not exist." ] },
      { h: "Which answers need the most care", p: [
        "Be most careful with health, legal and money questions, exam facts, statistics, recent news, and any quote, book or web link the AI gives you. Mistakes matter less when you are brainstorming, rewriting your own text or asking for caption ideas." ] },
      { h: "A five-step checking routine", p: [
        "Run these steps on any answer you plan to rely on:" ],
        list: [
          "Underline the checkable claims: names, dates, numbers, laws, quotes.",
          "Search each claim on an official or primary source (a government site, the organisation itself, the original study), not just another summary.",
          "Compare two independent sources. If they disagree, look for the original.",
          "Open every link or book the AI mentions. If you cannot find it, treat it as invented.",
          "Redo calculations yourself with a calculator or spreadsheet.",
        ] },
      { h: "A source comparison, step by step", p: [
        "Here is how a comparison looks in practice. The first row uses a real official figure; the others show typical situations." ],
        table: {
          caption: "Comparing what the AI said with what a source says",
          head: ["What the AI said", "What the source says", "Result"],
          rows: [
            ["\"Teenagers need about 6 hours of sleep.\"", "The CDC's sleep page for students lists 8 to 10 hours for ages 13 to 18.", "Wrong. Use the official figure, and cite the CDC, not the AI."],
            ["\"See the 2019 study by Smith in the Journal of Learning Science.\"", "A search for the exact title and journal finds nothing.", "Treat the reference as invented until you find the real paper."],
            ["\"The exam fee is 5,000 rupees.\"", "The exam board's own site shows a different, newer fee.", "Prices change. Trust the organisation's current page and note the date."],
          ],
        } },
      { h: "Why independent sources matter", p: [
        "Two websites that repeat the same claim are not two sources if one copied the other, or both copied the same wrong original. Independent means each source got the information separately, for example a government statistics office and a university study that collected their own data. If you find many pages saying the same thing, look for where it started.",
        "Researchers call one useful habit lateral reading: instead of staying on an unfamiliar site, open other tabs and see what other sources say about it. In a 2021 study by Stanford researchers, college students who learned lateral reading in an online course used it more often afterwards. A 2022 Stanford study found that high-school students who received six 50-minute lessons in digital literacy were twice as likely to spot questionable websites as before." ] },
      { h: "A verification prompt you can reuse", p: [
        "Paste this after an AI answer you want to check:" ],
        example: {
          title: "Verification prompt",
          text: "List the factual claims in your answer. Identify which ones may be uncertain. Give me search terms and possible primary sources to verify them. Do not invent references.",
        },
        after: [
          "This prompt helps you plan the check, but the AI can still be wrong about its own uncertainty and can still invent a source. The real check is opening the source yourself. You can run it in our [chat](/chat)." ] },
      { h: "Use AI to learn, not to skip learning", p: [
        "A good use of AI is asking for a simple explanation and then writing the idea in your own words. If you cannot explain it without looking, you have not learned it yet. For homework, ask for the method, then do the problem yourself.",
        "Also keep private data out of chats: passwords, bank details and identity numbers should never be typed into an AI tool. See [how to ask better questions](/guides/how-to-write-better-ai-prompts) for safer habits." ] },
    ],
    sources: [
      { t: "OpenAI: Why language models hallucinate", u: "https://openai.com/index/why-language-models-hallucinate/" },
      { t: "CDC: Sleep and Health (used in the source comparison)", u: "https://www.cdc.gov/healthy-schools/sleep/" },
      { t: "Breakstone et al. (2021), Lateral reading: College students learn to critically evaluate internet sources in an online course", u: "https://doi.org/10.37016/mr-2020-56" },
      { t: "Stanford Graduate School of Education (2022): It doesn't take long to learn how to spot misinformation online", u: "https://ed.stanford.edu/news/it-doesn-t-take-long-learn-how-spot-misinformation-online-stanford-study-finds" },
    ],
    related: [
      { slug: "how-to-write-better-ai-prompts", why: "Prompts that ask for format, limits and uncertainty." },
      { slug: "how-to-make-a-study-plan", why: "Learn by recalling, not by copying an AI answer." },
      { slug: "how-ai-image-generators-work", why: "Why AI pictures can contain odd or wrong details too." },
    ],
  },
];

export const ARTICLES: Article[] = [...BASE, ...MORE];

export const articleBySlug = (slug: string) => ARTICLES.find((a) => a.slug === slug);
