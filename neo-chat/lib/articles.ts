export type Article = {
  slug: string;
  title: string;
  description: string;
  date: string; // YYYY-MM-DD
  minutes: number;
  updated: string; // YYYY-MM-DD, last fact-check
  sections: Section[];
  sources: { t: string; u: string }[];
};

export type Section = {
  h: string;
  p: string[];
  list?: string[]; // numbered, practical steps
  example?: { title: string; text: string }; // worked example box
};

export const AUTHOR = "MUHAMMAD.HASSAN";

import { MORE } from "./articles-more";

const BASE: Article[] = [
  {
    slug: "how-to-write-a-good-cv",
    title: "How to Write a Good CV: A Simple Step-by-Step Guide",
    description: "A practical guide to writing a CV that gets read: what to include, how to turn duties into results, and a before-and-after example.",
    date: "2026-12-06",
    updated: "2026-12-23",
    minutes: 6,
    sections: [
      { h: "Start with one clear target", p: [
        "A CV is not your life story. It answers one question for the reader: should we talk to this person? Before you write a line, copy the job advert (or the course description) into a note and underline the skills it asks for. Those underlined words decide what goes at the top of your CV.",
        "If you apply for different kinds of roles, keep one master CV with everything, and make a short copy for each application that keeps only the lines that match the advert." ] },
      { h: "The parts every CV needs", p: [
        "There is no single official format, and customs differ between countries and industries, so check the employer's instructions first. Most CVs share the same building blocks:" ],
        list: [
          "Contact details: name, phone, a professional email address (a version of your real name works best) and your city.",
          "A two or three line summary: who you are, your strongest skills, and the role you want.",
          "Experience or projects, newest first. If you have little work history, lead with education and projects, then add volunteering, internships and class work.",
          "Education: course, institution and year.",
          "Skills: only the ones you can really demonstrate, written the way the advert words them.",
        ] },
      { h: "Describe results, not just duties", p: [
        "A list of duties tells the reader what your job title already says. A result tells them what you were able to do. Wherever you can, add a number: how many people, how much time saved, how much sold. If you do not have exact figures, an honest estimate marked with \"about\" is better than nothing, but never invent one, because interviewers ask about every line.",
        "Start each point with a verb such as led, built, organised, reduced or taught, and keep it to one or two lines." ],
        example: {
          title: "Before and after",
          text: "Before: \"Responsible for social media.\"\nAfter: \"Posted three times a week on the shop's Instagram page and grew followers from about 400 to 900 in six months.\"\n\nThe second version says what you did, how often, and what changed. Notice that it is also easy to check, which makes it more believable.",
        } },
      { h: "Keep it short and easy to scan", p: [
        "For most people one page is enough, and two pages is a sensible limit unless the field expects more (academic CVs, for example, are longer). Use one clean font, normal margins and plain headings such as Experience, Education and Skills.",
        "Some employers use software to sort applications before a person reads them, and fancy layouts, text boxes and tables can confuse it. Plain headings and a PDF or Word file, as the employer asks, are the safest choice." ] },
      { h: "Check it like a stranger would", p: [
        "Read it aloud, then ask someone else to read it for ten seconds and tell you what they remember. If they cannot say what job you want, rewrite the summary. Check that dates add up, that names and spellings are correct, and that every claim is true.",
        "An AI assistant can suggest tighter wording or ask you interview-style questions about your experience. Treat its text as a draft: keep the facts yours and the voice your own." ] },
    ],
    sources: [], // general practical advice; no single authoritative source, so none is claimed
  },
  {
    slug: "how-to-make-a-study-plan",
    title: "How to Make a Study Plan That You Can Actually Follow",
    description: "Build a realistic revision plan using small blocks, self-testing and spaced review, backed by research on what works for learning.",
    date: "2026-12-06",
    updated: "2026-12-23",
    minutes: 7,
    sections: [
      { h: "Count the days and list the topics", p: [
        "Start with two numbers: days until the exam, and topics you must cover. Write every topic on one list, then mark each as strong, medium or weak. Weak topics and topics worth many marks get more time. Be honest about how many hours you really have each day, because a plan fails when it assumes more than you will do.",
        "Leave one free day per week as a buffer. Plans never survive contact with real life, and a buffer day means a missed day does not wreck the schedule." ] },
      { h: "Choose methods that research supports", p: [
        "A large review of ten popular study techniques by Dunlosky and colleagues (2013) rated two as having high utility: practice testing (quizzing yourself) and distributed practice (spreading study over time). Rereading, highlighting and summarising were rated low utility on their own.",
        "This matters for planning. It means a good plan is not \"read chapter 4 twice\", it is \"close the book and answer questions on chapter 4, then do it again later\"." ] },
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
          title: "A sample week for three exams",
          text: "Mon: Maths new topic + 10 min recall of Friday's English notes\nTue: Physics new topic + recall Maths\nWed: English new topic + recall Physics\nThu: Past-paper questions on the weakest subject\nFri: Recall all three subjects, 15 minutes each\nSat: One full past paper under time limit, then fix mistakes\nSun: Buffer day and rest",
        } },
      { h: "Protect sleep and keep a daily end-note", p: [
        "The US Centers for Disease Control and Prevention (CDC) lists 8 to 10 hours of sleep for teenagers aged 13 to 17 and 7 or more hours for adults. Cutting sleep to fit in more study usually backfires, because tired learners study more slowly and remember less.",
        "At the end of each day, spend two minutes ticking off what you finished and writing tomorrow's first task. It makes starting easy and shows you real progress." ] },
    ],
    sources: [
      { t: "Dunlosky et al. (2013), Improving Students' Learning With Effective Learning Techniques", u: "https://www.psychologicalscience.org/journals/pspi/1529100612453266/" },
      { t: "Roediger & Karpicke (2006), Test-enhanced learning, Psychological Science", u: "https://pubmed.ncbi.nlm.nih.gov/16507066/" },
      { t: "CDC: About Sleep (recommended hours by age)", u: "https://www.cdc.gov/sleep/about/" },
    ],
  },
  {
    slug: "how-to-write-better-ai-prompts",
    title: "How to Ask AI Better Questions and Get Better Answers",
    description: "Five habits for writing clear prompts, with side-by-side weak and strong examples you can adapt.",
    date: "2026-12-06",
    updated: "2026-12-23",
    minutes: 5,
    sections: [
      { h: "Say what you want and why", p: [
        "An assistant can only work with what you tell it. A useful formula is: task + audience + length + tone. Each part removes a guess the AI would otherwise have to make." ],
        example: {
          title: "Weak and strong version of the same request",
          text: "Weak: \"Write about dogs.\"\nStrong: \"Write a 100-word paragraph on why dogs make good pets, for a class of 10-year-olds. Friendly tone, no difficult words.\"\n\nThe strong prompt fixes the length, audience and tone, so the first answer is usually close to what you need.",
        } },
      { h: "Give it the details it cannot guess", p: [
        "The AI does not know your situation. For a study plan, say the subject, the exam date and your daily hours. For an email, say who it is for and what you want to happen. Paste the text you want improved, and add rules such as \"under 80 words\" or \"simple English\".",
        "Avoid pasting private details such as passwords, ID numbers or other people's personal information." ] },
      { h: "Ask for a format", p: [
        "If you do not name a format you get whatever the model picks. Ask for a table, three options, numbered steps or one paragraph. For learning, a useful pattern is: \"Explain this simply, give one example, then ask me one question to check I understood.\"" ] },
      { h: "Improve the answer in small steps", p: [
        "Treat the first reply as a draft. Follow-up requests are usually faster than trying to write a perfect prompt first." ],
        list: [
          "\"Make it shorter and keep the second point.\"",
          "\"Use a friendlier tone, like I am writing to a teacher I know well.\"",
          "\"Give me two more options with different openings.\"",
          "\"Which part of this is least certain? Tell me what I should verify.\"",
        ] },
      { h: "Use your language, then verify what matters", p: [
        "You can write in English, Urdu or Roman Urdu and ask for the answer in a different language. When something important rests on the answer, such as a date, a figure, health, money or law, treat the reply as a lead to check. The guide on checking AI answers explains why and how." ] },
    ],
    sources: [
      { t: "OpenAI: Why language models hallucinate (why confident wrong answers happen)", u: "https://openai.com/index/why-language-models-hallucinate/" },
    ],
  },
  {
    slug: "how-to-write-instagram-captions",
    title: "How to Write Instagram Captions People Actually Read",
    description: "Practical caption formulas, a first-line checklist and honest advice on hashtags, with examples for different kinds of photos.",
    date: "2026-12-06",
    updated: "2026-12-23",
    minutes: 5,
    sections: [
      { h: "Win the first line", p: [
        "Instagram shows only the start of a long caption before a \"more\" link, so the first line has to earn the tap. Lead with a feeling, a question or a small surprise, and keep the details for later. The exact cut-off differs between screens, so test by viewing your draft post on your own phone before publishing." ] },
      { h: "Match the photo and your voice", p: [
        "Read the caption aloud. If you would never say it to a friend, rewrite it. A calm landscape suits a quiet line; a group photo suits something playful. English, Urdu and Roman Urdu are all fine, as long as it is the language your followers actually use." ] },
      { h: "Four formulas to start from", p: [
        "Pick one, write a rough version, then cut every word that does not help." ],
        list: [
          "Story: one or two sentences about what was happening, ending on a detail.",
          "Question: ask something easy to answer in a few words, such as \"Tea or coffee on a day like this?\"",
          "Short line: five words or fewer when the picture says everything.",
          "Tip: share one small thing you learned, such as the best time to visit a place.",
        ],
        },
      { h: "Examples for different photos", p: [
        "These are original examples to show the idea, not templates to copy word for word." ],
        example: {
          title: "Same idea, three photos",
          text: "Street food stall: \"Ten minutes in the queue. Worth every one.\"\nGraduation photo: \"Four years, one very tired smile.\"\nMountain view: \"Best view of the trip came after the worst part of the climb. Where's your favourite hard-earned view?\"",
        } },
      { h: "Hashtags, emojis and honesty", p: [
        "Instagram's own Creators account has recommended using only a few hashtags, three to five, instead of a wall of tags, and the platform's hashtag rules have been changing, so check what the app currently allows. Choose tags that describe the photo or place, not popular but unrelated ones. One or two emojis add warmth; too many make a caption hard to read.",
        "If you use an AI assistant for ideas, ask for five options in different tones and rewrite your favourite in your own words. Make sure the caption is true, fits the photo, and respects the people in it." ] },
    ],
    sources: [
      { t: "Hootsuite: Experiment on how many Instagram hashtags to use (reports Instagram Creators' 3 to 5 recommendation)", u: "https://blog.hootsuite.com/experiment-instagram-hashtags/" },
    ],
  },
  {
    slug: "how-to-check-ai-answers",
    title: "How to Check an AI Answer Before You Trust It",
    description: "Why AI sometimes states false things confidently, which answers need extra care, and a five-step routine for checking them.",
    date: "2026-12-06",
    updated: "2026-12-23",
    minutes: 6,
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
        ],
        example: {
          title: "A worked check",
          text: "Imagine an AI says: \"Teenagers need about 6 hours of sleep.\"\nCheck: the CDC's sleep page lists 8 to 10 hours for ages 13 to 17.\nResult: the AI answer was wrong, and one official page was enough to catch it.",
        } },
      { h: "Ask the AI to help you check, carefully", p: [
        "You can ask \"What in your answer are you least sure about?\" or \"What would I search to verify this?\". These prompts often surface weak spots, but the AI's confidence is not proof. The real check is always an outside source." ] },
      { h: "Use AI to learn, not to skip learning", p: [
        "A good use of AI is asking for a simple explanation and then writing the idea in your own words. If you cannot explain it without looking, you have not learned it yet. For homework, ask for the method, then do the problem yourself.",
        "Also keep private data out of chats: passwords, bank details and identity numbers should never be typed into an AI tool." ] },
    ],
    sources: [
      { t: "OpenAI: Why language models hallucinate", u: "https://openai.com/index/why-language-models-hallucinate/" },
      { t: "CDC: About Sleep (used in the worked example)", u: "https://www.cdc.gov/sleep/about/" },
    ],
  },
];

export const ARTICLES: Article[] = [...BASE, ...MORE];

export const articleBySlug = (slug: string) => ARTICLES.find((a) => a.slug === slug);
