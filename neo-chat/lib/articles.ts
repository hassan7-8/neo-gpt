export type Article = {
  slug: string;
  title: string;
  description: string;
  date: string; // YYYY-MM-DD
  minutes: number;
  sections: { h: string; p: string[] }[];
};

import { MORE } from "./articles-more";

const BASE: Article[] = [
  {
    slug: "how-to-write-a-good-cv",
    title: "How to Write a Good CV: A Simple Step-by-Step Guide",
    description: "A clear, practical guide to writing a CV that gets read: what to include, how to word it, and the mistakes to avoid.",
    date: "2026-12-06",
    minutes: 5,
    sections: [
      { h: "Start with one clear goal", p: [
        "A CV is not your life story. It is a short document that answers one question for the person reading it: should we talk to this person? Before you write anything, decide which job or study place you are aiming for, and keep that target in mind for every line.",
        "If you apply for different kinds of roles, keep a main CV and change a few lines for each application. Employers can tell when a CV was written for them." ] },
      { h: "The parts every CV needs", p: [
        "Put your name, phone number, email and city at the top. Use a simple, professional email address, ideally some version of your real name.",
        "Next, write a summary of two or three lines: who you are, what you are good at, and what you are looking for. After that, list your work experience or projects, your education, and your skills. If you have little experience, put education and projects first and add volunteering, internships or class work." ] },
      { h: "Describe results, not just duties", p: [
        "Compare two lines. The first: \"Responsible for customer calls.\" The second: \"Handled around 40 customer calls a day and resolved most issues on the first call.\" The second shows what you achieved. Wherever you can, add a number, such as how many people, how much time saved or how much sold.",
        "Start each point with a strong action word like led, built, improved, organised or taught, and keep each point to one or two lines." ] },
      { h: "Keep it short and easy to scan", p: [
        "For most people, one page is enough, and two pages is the limit. Use a clean font, normal margins and clear headings. Avoid photos, colourful boxes and long paragraphs unless the job or country expects them.",
        "Many employers use software to read CVs first, so use plain headings such as Experience, Education and Skills, and save the file as a PDF unless told otherwise." ] },
      { h: "Check it before you send it", p: [
        "Spelling mistakes are one of the most common reasons CVs are rejected. Read your CV out loud, then ask a friend or teacher to read it. Make sure dates are correct and that every claim is true, because interviewers will ask about them.",
        "You can also ask an AI assistant to suggest clearer wording or to interview you about your experience, but always check the final text yourself and keep it honest and in your own voice." ] },
    ],
  },
  {
    slug: "how-to-make-a-study-plan",
    title: "How to Make a Study Plan That You Can Actually Follow",
    description: "A realistic way to plan your revision for exams, using small daily goals, active recall and regular breaks.",
    date: "2026-12-06",
    minutes: 5,
    sections: [
      { h: "Count the days and list the topics", p: [
        "Start with two numbers: how many days you have until the exam, and how many topics or chapters you must cover. Write every topic on a list. If you cannot finish everything, mark the topics that carry the most marks or that you find hardest, and give those extra time.",
        "Plans fail when they are too ambitious. It is better to plan three focused hours you will really do than eight hours you will skip." ] },
      { h: "Split the days into small blocks", p: [
        "Study in blocks of 25 to 45 minutes with a 5 to 10 minute break. During the block, put your phone in another room. One block should have one small goal, such as \"finish and test myself on chapter 4, part 1\", not \"study biology\".",
        "Plan fewer new topics per day than you think you can manage, and leave one short slot each day free in case something takes longer than expected." ] },
      { h: "Use active recall instead of re-reading", p: [
        "Re-reading feels productive but teaches less than trying to remember. Close the book and write down everything you remember about a topic, then check what you missed. Another good method is to explain the topic out loud as if you were teaching a friend.",
        "Practice questions and past papers are active recall at its best. Do them early, not only in the last week." ] },
      { h: "Repeat topics over time", p: [
        "You forget most of what you learn unless you see it again. Plan to revisit each topic after one day, then after about three days, then after a week. This is called spaced repetition, and even short ten-minute reviews help a great deal.",
        "A simple seven-day pattern: days 1 to 4 learn new topics, day 5 review days 1 and 2, day 6 review days 3 and 4, day 7 do a past paper and fix your weak spots." ] },
      { h: "Look after the basics", p: [
        "Sleep, food, water and a little movement affect memory more than most people realise. Studying all night usually costs you more marks than it earns.",
        "At the end of each day, spend two minutes ticking off what you finished and writing tomorrow's first task. This makes it easy to start and shows your progress." ] },
    ],
  },
  {
    slug: "how-to-write-better-ai-prompts",
    title: "How to Ask AI Better Questions and Get Better Answers",
    description: "Five simple habits for writing prompts that give clear, useful AI answers, with examples you can copy.",
    date: "2026-12-06",
    minutes: 4,
    sections: [
      { h: "Say what you want and why", p: [
        "An AI assistant works best when it knows the goal. Compare \"Write about dogs\" with \"Write a 100-word paragraph about why dogs make good pets, for a class of 10-year-olds.\" The second tells the AI the length, the topic and the audience, so the answer fits your need.",
        "A useful formula is: task + audience + length + tone." ] },
      { h: "Give it the details it cannot guess", p: [
        "The AI does not know your situation unless you tell it. If you want a study plan, mention your subject, the exam date and how many hours a day you have. If you want an email, say who it is for and what you want to happen.",
        "Paste the text you want improved. Add any rules, such as \"keep it under 80 words\" or \"use simple English\"." ] },
      { h: "Ask for a format", p: [
        "Say how you want the answer: a short list, a table, three options, step by step, or one paragraph. If you do not ask, you get whatever the AI chooses.",
        "For learning, try \"Explain this simply, then give me an example, then ask me one question to check I understood.\"" ] },
      { h: "Improve the answer in steps", p: [
        "The first reply is a draft. Follow up with small requests: \"Make it shorter\", \"Use a friendlier tone\", \"Give me two more options\" or \"Explain the second point in more detail.\" This is usually faster than trying to write the perfect prompt at the start.",
        "You can write in Urdu, Roman Urdu or English, and you can ask the answer to be in a different language from your question." ] },
      { h: "Always check important things", p: [
        "AI can sound confident and still be wrong, especially with numbers, dates, names and recent events. For anything that matters, such as health, money, law or an exam answer, verify it with a trusted source. Treat the AI as a helpful assistant, not as the final authority." ] },
    ],
  },
  {
    slug: "how-to-write-instagram-captions",
    title: "How to Write Instagram Captions People Actually Read",
    description: "Practical tips and simple formulas for captions that fit your photo, sound like you and invite people to respond.",
    date: "2026-12-06",
    minutes: 4,
    sections: [
      { h: "Lead with the first line", p: [
        "Most people only see the first line before the caption is cut off, so make that line count. Start with something short and interesting: a feeling, a question, or a small surprise. Save the details for after it." ] },
      { h: "Match the photo and your voice", p: [
        "The best captions sound like you. If your friends would never say it out loud, rewrite it. A calm sunset photo suits a quiet line, a group photo suits something playful. You can write in English, Urdu or Roman Urdu, whichever your followers use." ] },
      { h: "Three easy formulas", p: [
        "Story: one or two sentences about what was happening. Question: ask followers something simple that they can answer in the comments, such as their favourite place. Short and sweet: five words or fewer, when the picture says everything.",
        "Example for a sunset photo: \"Golden hour, no filter needed.\"" ] },
      { h: "Use hashtags and emojis lightly", p: [
        "A few specific hashtags work better than a wall of general ones. Choose tags that describe the photo or the place. One or two emojis can add warmth, but too many make a caption hard to read." ] },
      { h: "Ask for a push, then edit", p: [
        "If you are stuck, ask an AI assistant for five caption options in different tones, then pick one and change it into your own words. Never post text that you have not read, and make sure that it fits the photo and respects other people in it." ] },
    ],
  },
  {
    slug: "how-to-check-ai-answers",
    title: "How to Check an AI Answer Before You Trust It",
    description: "AI tools are useful but can be wrong. Learn simple checks to catch mistakes before you use an answer.",
    date: "2026-12-06",
    minutes: 4,
    sections: [
      { h: "Why AI makes mistakes", p: [
        "AI assistants write answers by predicting words that fit well together. Most of the time that gives helpful results, but sometimes it produces something that sounds right and is not. The mistakes are often in the small details: a date, a number, a name, or a source that does not exist." ] },
      { h: "Which answers need extra care", p: [
        "Be most careful with health, legal and money questions, exam facts, statistics, news and anything that happened recently, and quotes or references. For creative help like captions, ideas or rewriting your own text, a small mistake matters less." ] },
      { h: "A quick checking routine", p: [
        "First, ask the AI how sure it is and what it based the answer on. Second, search the key fact on a trusted website, such as an official or well-known source. Third, compare two sources, because if they disagree, dig deeper. Fourth, for calculations, redo the maths yourself or with a calculator.",
        "If the AI gives a link or a book title, open it to make sure it really exists." ] },
      { h: "Use AI to learn, not to replace thinking", p: [
        "One of the best uses of AI is asking it to explain something in simple words and then checking your understanding by writing the idea in your own words. If you cannot explain the answer yourself, you have not learned it yet.",
        "For homework, use the AI to understand the method, then do the work yourself." ] },
      { h: "Protect your information", p: [
        "Do not share passwords, bank details or identity numbers in a chat. Treat anything you type as something that may be seen by the company that runs the service." ] },
    ],
  },
];

export const ARTICLES: Article[] = [...BASE, ...MORE];

export const articleBySlug = (slug: string) => ARTICLES.find((a) => a.slug === slug);
