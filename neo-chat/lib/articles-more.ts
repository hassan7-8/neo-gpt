import type { Article } from "./articles";

const UPDATED = "2026-12-27";

export const MORE: Article[] = [
  {
    slug: "how-to-write-a-professional-email",
    title: "How to Write a Professional Email: Structure, Tone and Examples",
    description: "A step-by-step method for emails that get answered: subject lines, a reusable template, bad-versus-good rewrites, attachments and a Pakistan-based example.",
    date: "2026-12-07",
    updated: UPDATED,
    minutes: 8,
    sections: [
      { h: "The pattern behind almost every good email", p: [
        "University writing centres and workplace guides describe the same structure: a specific subject line, a greeting, a clear statement of why you are writing, the details the reader needs, and a polite close. Learn that pattern once and you can write most emails in a few minutes." ] },
      { h: "A reusable email template", p: [
        "Use these seven parts in order. Fill in only what applies." ],
        list: [
          "Subject: the topic in a few specific words, plus any date or reference.",
          "Greeting: \"Dear Ms Khan,\" or \"Hello Ahmed,\".",
          "Reason for writing: one clear sentence.",
          "Important details: dates, numbers, what is attached.",
          "Request or next step: what you want the reader to do, and by when.",
          "Closing: \"Thank you for your time. Kind regards,\".",
          "Name: your full name, and your class, role or organisation.",
        ],
        download: {
          label: "Download the email template (Word, .docx)",
          href: "/downloads/email-template.docx",
          note: "A one-page table with notes for each part and a checklist to use before you press Send.",
        } },
      { h: "Write a subject line that does the work", p: [
        "Your subject line should say what the email is about, briefly. MIT's communication guidance also notes that subject lines can be cut off on phones, so put the key words first. Vague one-word subjects such as \"Help\" or \"Meeting\" are the standard examples of what not to do." ],
        example: {
          title: "Weak and strong subject lines",
          text: "Weak: \"Help\"  \"Job\"  \"URGENT!!!\"\nStrong: \"Assignment 3: request for two-day extension\"\n\"Application: Junior Accountant, ref JA-14\"\n\"Reference letter request, due 20 December\"",
        } },
      { h: "Greet by name and spell it right", p: [
        "Use the person's name and title when you know them: \"Dear Ms Khan,\". If the recipient has written to you informally, you can follow their lead with \"Hello Ahmed,\". If you do not know a name, find it on the organisation's website first; \"Dear Hiring Team,\" is the fallback. Copy the spelling exactly from their signature or profile." ] },
      { h: "Put the request in the first two lines", p: [
        "Busy readers decide quickly whether to read on. Say who you are if needed and what you want straight away, then give only the supporting details: dates, numbers, what is attached and what you want them to do next. Use short paragraphs, and turn several questions into a short numbered list so none is missed." ] },
      { h: "Tone: calm, specific, respectful", p: [
        "Avoid slang, text-speak, all capitals and strings of exclamation marks. When you are complaining, describe the facts and the outcome you would like rather than blaming a person. Read the email aloud; if a sentence would sound rude spoken to the person's face, rewrite it." ] },
      { h: "From poor email to professional email", p: [
        "Here is the same message before and after. Notice what changes: a subject, a greeting, the facts, one clear request and a polite close." ],
        example: [
          {
            title: "Before (poor)",
            text: "Subject: help\n\nhi sir i cant submit assignment its not working pls tell me what to do urgent!!!",
          },
          {
            title: "After (professional)",
            text: "Subject: Assignment 3: cannot upload file to the portal\n\nDear Mr Raza,\n\nI am in Class 10-B. When I try to upload Assignment 3 to the portal, I get the message \"File type not allowed\". The deadline is Friday 18 December.\n\nI have attached the assignment as a PDF (Ayesha_Khan_Assignment3.pdf). Could you please tell me if I may submit it by email instead?\n\nThank you for your help.\n\nKind regards,\nAyesha Khan\nClass 10-B",
          },
        ] },
      { h: "A sample email in a Pakistani school or university setting", p: [
        "Both examples are invented samples with made-up names and details, to show structure. Change them to fit your situation. Pakistani schools and universities often have their own forms and email addresses, so check the office's website for the right contact first." ],
        example: [
          {
            title: "Question to a university admissions office",
            text: "Subject: Question about fee submission deadline, BS Computer Science (Fall 2027)\n\nDear Admissions Office,\n\nMy name is Hamza Ali and I have applied for BS Computer Science (application no. 12345). Could you please confirm the last date for submitting the first-semester fee, and whether instalments are possible?\n\nI have attached my offer letter as a PDF. Please tell me if you need any other document.\n\nThank you for your time.\n\nKind regards,\nHamza Ali\n0300 0000000",
          },
          {
            title: "Request for leave to a school principal",
            text: "Subject: Leave request for Zainab Fatima, Class 7-A, 14 to 15 December\n\nDear Principal Sahiba,\n\nI am writing to request leave for my daughter, Zainab Fatima (Class 7-A), on 14 and 15 December because of a family wedding out of town. She will complete the missed homework on her return.\n\nThank you for your consideration.\n\nYours sincerely,\nMrs Saima Fatima",
          },
        ] },
      { h: "Attachments: names, mentions and checks", p: [
        "Attachments are where many emails go wrong. Four habits help:" ],
        list: [
          "Use a clear file name. Career-services advice on application files recommends names like your last and first name rather than something generic such as \"Resume2\", so the reader can find it later.",
          "Mention the attachment in the email and say what it is (\"I have attached my CV as a PDF\").",
          "Check that the correct and final version is attached before you press Send.",
          "Avoid sending unnecessary sensitive information, such as ID numbers or bank details, unless the organisation has asked for them through its official process.",
        ],
        after: [
          "Sending a CV? Our [CV guide](/guides/how-to-write-a-good-cv) has an editable template and notes on file format." ] },
      { h: "Follow-up email after no reply", p: [
        "Timing depends on the situation. For an ordinary request, a few working days is a reasonable general guide. For an urgent matter, or when a formal deadline is only days away, wait less, and state the date politely. For formal processes such as applications or scholarships, first check the response time the organisation has published, and do not chase before it has passed. Send one short follow-up in the same thread:" ],
        example: {
          title: "Polite follow-up",
          text: "Subject: Re: Reference letter request, due 20 December\n\nDear Mr Raza,\n\nI wanted to check whether you had a chance to see my request below. The deadline is 20 December, so I am happy to send any extra details that would help.\n\nThank you,\nSara",
        } },
      { h: "Last check before you send", p: [
        "Check the recipient address, the spelling of names, and that the file you mention is actually attached. Avoid \"Reply All\" unless everyone needs the answer. If you used an AI assistant to draft, edit the result so it sounds like you and every fact in it is correct. The [prompt guide](/guides/how-to-write-better-ai-prompts) has an email example." ] },
    ],
    sources: [
      { t: "Purdue OWL: Email etiquette", u: "https://owl.purdue.edu/owl/general_writing/academic_writing/email_etiquette.html" },
      { t: "MIT Communication Lab: Professional email", u: "https://mitcommlab.mit.edu/be/commkit/professional-email" },
      { t: "George Mason University Career Services: Make applications tech-friendly (file naming)", u: "https://webdocs.gmu.edu/wp-content/uploads/MakeApplicationsTechFriendly.pdf" },
    ],
    related: [
      { slug: "how-to-write-a-good-cv", why: "What to attach when you apply for a job." },
      { slug: "how-to-write-better-ai-prompts", why: "Prompts that draft an email you then edit." },
      { slug: "how-to-learn-english-faster", why: "Build the English phrases you need for formal writing." },
    ],
  },
  {
    slug: "time-management-for-students",
    title: "Time Management for Students: 7 Methods to Try",
    description: "Seven free time-management methods for students to try, with a sample weekly timetable, Pomodoro alternatives, ways to handle distractions and a printable planner.",
    date: "2026-12-08",
    updated: UPDATED,
    minutes: 9,
    sections: [
      { h: "Why time seems to disappear", p: [
        "Most students do not lack hours; they lose them in small pieces: unclear tasks, constant phone checks and big jobs left to the last night. Good time management means deciding in advance what matters and protecting time for it. None of the methods below needs an app or money.",
        "People differ, and so do their schools, homes and responsibilities. Treat the seven methods as things to try, keep the ones that help you, and drop the rest. They do not work equally well for every student." ] },
      { h: "1. Keep one capture list", p: [
        "Write every task, deadline and exam date in one place, a notebook or a notes app. Spend two minutes each evening choosing tomorrow's tasks from it. Writing things down means you no longer need to hold them in your head." ] },
      { h: "2. Pick three priorities a day", p: [
        "Choose the three tasks that matter most tomorrow and do them first. Two questions help: What has the nearest deadline? What will be hardest to catch up on later? Anything extra is a bonus, not an obligation." ] },
      { h: "3. Use the Pomodoro technique, or a version that fits you", p: [
        "Francesco Cirillo developed this method as a university student in the late 1980s, using a tomato-shaped kitchen timer (pomodoro is Italian for tomato). The standard version is 25 minutes of focused work followed by a 5 minute break, with a longer break after four rounds. Cirillo's rules also say a Pomodoro is not split: if you are interrupted, you restart the round." ],
        list: [
          "Choose one task and set a timer for 25 minutes.",
          "Work on only that task. Keep your phone out of reach.",
          "When the timer rings, stop and take 5 minutes away from the screen.",
          "After four rounds take a longer break, 15 to 30 minutes.",
        ],
        after: [
          "Not everyone can concentrate for 25 minutes, especially when starting out, tired or dealing with a noisy home. If 25 minutes feels too long, shorten the work period and lengthen it gradually. The patterns below are our suggestions for adjusting the idea; Cirillo's own version is the 25 and 5 pattern." ],
        table: {
          caption: "Work and break patterns to try (adjust freely)",
          head: ["Pattern", "Work", "Break", "Good for"],
          rows: [
            ["Short start", "15 minutes", "3 minutes", "Days when it is hard to begin, or when you are easily distracted"],
            ["Standard", "25 minutes", "5 minutes", "The classic Pomodoro rhythm"],
            ["Longer focus", "40 minutes", "10 minutes", "Writing, problem sets, or reading that needs a long run-up"],
            ["Deep work", "50 minutes", "10 minutes", "Only when you can really keep distractions away"],
          ],
        } },
      { h: "4. Plan backwards from the deadline", p: [
        "Start from the due date and work backwards, putting each mini-deadline in your calendar." ],
        example: {
          title: "Essay due on the 20th",
          text: "12th: research finished, five sources saved\n14th: outline done\n16th: first draft finished\n18th: edit with fresh eyes, check references\n19th: final read-through and submit early if allowed\n\nThe big task becomes five small ones, and the last night is a buffer rather than a panic.",
        } },
      { h: "5. Use your best hours for the hardest work", p: [
        "Notice when you think most clearly, and give that window to difficult subjects. Use lower-energy hours for easy jobs such as tidying notes. Put class times, study blocks, meals, exercise and rest in a weekly timetable so your days are predictable." ] },
      { h: "A sample weekly timetable for a school student", p: [
        "This is an example, not a rule. Change the times to match your own school hours, travel, prayers, family duties and energy. It covers school hours, homework, revision, breaks, sleep and free time." ],
        table: {
          caption: "Sample week (example only): adjust every time to your life",
          head: ["Time", "School days (Mon to Fri)", "Saturday", "Sunday"],
          rows: [
            ["6:30 to 8:00", "Wake up, wash, breakfast, travel", "Wake up, breakfast", "Wake up, breakfast"],
            ["8:00 to 14:00", "School hours (with the school's breaks)", "9:00 to 11:00: revision, two 40-minute blocks with a 10-minute break", "9:30 to 10:30: light revision of the week's weakest topic"],
            ["14:00 to 15:00", "Lunch and rest", "Free time, sport or family", "Free time, family"],
            ["15:00 to 16:30", "Homework (one 25-minute block, 5-minute break, repeat)", "Free time, errands", "Free time"],
            ["16:30 to 17:30", "Free time and exercise", "16:00 to 17:00: weekly review and planning", "Free time"],
            ["17:30 to 18:15", "Revision: recall block on today's lesson", "Free time", "17:00 to 17:30: pack bag, plan the week"],
            ["18:15 to 19:30", "Dinner and family time", "Dinner and family time", "Dinner and family time"],
            ["19:30 to 20:15", "Reading or second revision block", "Free time", "Free time"],
            ["20:15 to 21:30", "Free time, phone off by 21:30", "Free time", "Free time"],
            ["22:00 to 6:30", "Sleep (8.5 hours)", "Sleep", "Sleep"],
          ],
        },
        after: [
          "The CDC lists 8 to 10 hours of sleep for ages 13 to 18, which the 22:00 to 6:30 slot respects. Needs differ between people, so adjust the slot to what you need. Combine this timetable with the methods in our [study plan guide](/guides/how-to-make-a-study-plan)." ],
        download: {
          label: "Download the printable weekly planner (Word, .docx)",
          href: "/downloads/weekly-planner.docx",
          note: "A landscape grid with blocks from 6:00 to 22:00 for each day, a space for three weekly goals and a two-minute end-of-day note. Print it or copy it into a notebook.",
        } },
      { h: "6. Handle distractions on purpose", p: [
        "Distractions are not a character flaw; they are a design problem. Try one change at a time and keep what works:" ],
        list: [
          "Social media notifications: turn off alerts for study blocks, or put your phone in Do Not Disturb. Check messages at planned times, such as at each break.",
          "Unnecessary phone checking: leave the phone in another room, or give it to a family member for the length of one block. Each time you reach for it, write what you wanted to check on paper and look at the list at the break.",
          "Noisy study environment: use the quietest place and time you can, such as early morning. Headphones with plain, wordless sound can help some people, while others prefer silence. Tell family when you are in a study block.",
          "Procrastination: make the first step tiny, for example \"open the book and read one paragraph\" or \"work for just 10 minutes\". Starting is usually the hardest part, and once you start you often continue.",
        ],
        after: [
          "These are practical suggestions rather than research findings; if one does not suit you, try another." ] },
      { h: "7. Protect sleep, review on Sunday and say no sometimes", p: [
        "Giving up sleep to study more usually costs more than it gains. It is also acceptable to decline an extra activity when an exam is close; plan some free time so rest does not turn into guilt.",
        "Spend ten minutes each Sunday asking three questions: What did I finish? What kept slipping? What will I change next week? If Thursdays are always overloaded, move work earlier. Start with one or two methods rather than all seven; a small habit you keep is better than a perfect plan you abandon." ] },
    ],
    sources: [
      { t: "Francesco Cirillo, The Pomodoro Technique (publisher page)", u: "https://www.penguinrandomhouse.com/books/555557/the-pomodoro-technique-by-francesco-cirillo/9781524760700/" },
      { t: "CDC: Sleep and Health, how much sleep students need", u: "https://www.cdc.gov/healthy-schools/sleep/" },
    ],
    related: [
      { slug: "how-to-make-a-study-plan", why: "Fill your revision blocks with recall and spaced review." },
      { slug: "how-to-write-better-ai-prompts", why: "Ask an assistant to draft a schedule you then adjust." },
      { slug: "how-to-learn-english-faster", why: "A 30-minute daily routine that fits into a busy day." },
    ],
  },
  {
    slug: "how-to-learn-english-faster",
    title: "How to Learn English Faster: 10 Daily Habits for Beginners and Intermediate Learners",
    description: "Ten numbered daily habits for listening, reading, speaking, writing, vocabulary and grammar, with a flexible 30-minute routine, a weekly tracker and free resources.",
    date: "2026-12-09",
    updated: UPDATED,
    minutes: 9,
    sections: [
      { h: "Little and often beats a long weekend session", p: [
        "Language is built through repeated exposure. The British Council's LearnEnglish team advises reading and listening to English regularly and taking every chance to speak. Short daily practice fits that advice better than one long session a week. The ten habits below are numbered so you can start with one or two and add the others over time." ] },
      { h: "Habit 1: Fix a small daily time", p: [
        "Choose a time you will keep, such as after dinner, and a place with little noise. A routine removes the daily decision about whether to practise. Thirty minutes is a guide, not a rule: some beginners need shorter sessions of 10 to 15 minutes, and that is fine. Consistency matters more than the exact number of minutes." ] },
      { h: "Habit 2: Listen to things you actually enjoy", p: [
        "Start with subtitles, then try without. Aim for the main idea first and do not stop for every word. Listening to the same short clip again the next day shows you how much you have gained. Choose material at your level: the British Council's listening pages are organised by level from A1 (elementary) to C1 (advanced)." ] },
      { h: "Habit 3: Read for the story, not for the dictionary", p: [
        "Teachers writing for the British Council's TeachingEnglish site recommend extensive reading, which means reading a lot at a comfortable level, and advise not to worry about every unknown word. Choose topics you like, guess new words from context, and after reading pick just one or two words to look up." ] },
      { h: "Habit 4: Speak even when you are alone", p: [
        "The British Council's speaking advice is that the most powerful way to improve speaking is to use it, and suggests recording yourself. Describe your day aloud, then listen and fix one mistake at a time. If you can, find a language partner for a weekly conversation. Stay safe when meeting people online and never share private details." ] },
      { h: "Habit 5: Write three to five sentences a day", p: [
        "Keep a simple diary: what you did, what you plan, or how you feel. Short and correct is better than long and full of errors. Read it again the next day and fix one mistake. You can paste it into an AI assistant and ask it to correct it and explain why, then compare with a dictionary or textbook." ] },
      { h: "Habit 6: Learn words in phrases", p: [
        "Learn useful chunks such as \"make a decision\", \"take a break\" and \"look forward to\" instead of single words. Write each new phrase in a sentence about your own life, which makes it easier to remember." ],
        example: {
          title: "Beginner vocabulary exercise: five phrases, five sentences",
          text: "1. Phrase: make a decision\n   My sentence: I need to make a decision about my subjects.\n2. Phrase: take a break\n   My sentence: I take a break after 25 minutes of study.\n3. Phrase: look forward to\n   My sentence: I look forward to the weekend because I am visiting my cousins.\n4. Phrase: be good at\n   My sentence: I am good at drawing.\n5. Phrase: find out\n   My sentence: I want to find out how this app works.\n\nNow choose five phrases of your own, write what each means, and write your own sentence for each. Say each sentence aloud. A common mistake: after \"look forward to\" use -ing (look forward to seeing), not the base verb.",
        } },
      { h: "Habit 7: Practise one grammar point at a time", p: [
        "Instead of trying to learn all of grammar, choose one topic for a few days, such as the past simple. Then follow this method:" ],
        list: [
          "Choose one grammar topic (for example, past simple).",
          "Read a short explanation in a reliable source, such as the British Council's grammar pages.",
          "Write five sentences of your own using the rule.",
          "Check them against the examples, or ask a teacher or an AI assistant to mark them, and note each mistake.",
          "Next day, rewrite the sentences that had mistakes, without looking at the corrections.",
        ] },
      { h: "Habit 8: Put English into your day", p: [
        "Changing your phone's language to English adds free daily exposure. Label objects at home, describe what you see on the way to school, or follow a few English-language accounts about hobbies you like. Use an AI assistant as a tutor if you wish, but verify explanations with a good dictionary, since AI can be wrong." ] },
      { h: "Habit 9: Review yesterday before today's new work", p: [
        "Spend the first five minutes going over yesterday's phrases and mistakes. Review again after a few days and a week. Seeing material again after a gap helps memory more than cramming; the [study plan guide](/guides/how-to-make-a-study-plan) explains the idea of spaced review." ] },
      { h: "Habit 10: Track progress you can see", p: [
        "Save a one-minute recording this week and another in a month. Note days practised and phrases learned. Progress can feel slow and then jump, and a visible record keeps you going. Use this simple weekly table, or download a printable version." ],
        table: {
          caption: "Weekly tracker: write minutes practised each day",
          head: ["Skill", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun", "Total"],
          rows: [
            ["Listening", "", "", "", "", "", "", "", ""],
            ["Reading", "", "", "", "", "", "", "", ""],
            ["Speaking", "", "", "", "", "", "", "", ""],
            ["Writing", "", "", "", "", "", "", "", ""],
            ["Phrases and grammar", "", "", "", "", "", "", "", ""],
          ],
        },
        download: {
          label: "Download the printable weekly tracker (Word, .docx)",
          href: "/downloads/english-weekly-tracker.docx",
          note: "Includes the weekly table, space for five new phrases with your own sentences, and a line for one mistake you fixed.",
        } },
      { h: "A flexible 30-minute routine and free resources", p: [
        "You can split a half hour like this and change it to suit your level, or halve everything if you are a beginner:" ],
        list: [
          "10 minutes listening: a short video or podcast about something you like. Replay one minute and write three new words.",
          "10 minutes reading: a short article or graded reader.",
          "5 minutes speaking: say aloud what you did today.",
          "5 minutes writing: three to five simple sentences.",
        ],
        after: [
          "Free resources: the [British Council LearnEnglish free resources](https://learnenglish.britishcouncil.org/getting-started) offer listening, reading, writing, speaking, grammar and vocabulary organised by level, and a free level test helps you choose. For words, use the [Cambridge Dictionary](https://dictionary.cambridge.org/) or the [Oxford Learner's Dictionaries](https://www.oxfordlearnersdictionaries.com/definition/english). Choose material that is not too far above your level, or you will lose confidence." ] },
    ],
    sources: [
      { t: "British Council LearnEnglish: Improve your English level", u: "https://learnenglish.britishcouncil.org/level/improve-your-english-level" },
      { t: "British Council LearnEnglish: Getting started with our free resources (levels and skills)", u: "https://learnenglish.britishcouncil.org/getting-started" },
      { t: "British Council LearnEnglish: Listening (organised by CEFR level)", u: "https://learnenglish.britishcouncil.org/free-resources/listening" },
      { t: "TeachingEnglish (British Council): Habit formation, 5-minute tips for improving your English", u: "https://www.teachingenglish.org.uk/professional-development/teachers/knowing-subject/habit-formation-5-minute-tips-improving-your" },
      { t: "Cambridge Dictionary", u: "https://dictionary.cambridge.org/" },
      { t: "Oxford Learner's Dictionaries", u: "https://www.oxfordlearnersdictionaries.com/definition/english" },
    ],
    related: [
      { slug: "how-to-make-a-study-plan", why: "Spaced review and self-testing apply to languages too." },
      { slug: "how-to-write-a-professional-email", why: "Practise formal English by writing real emails." },
      { slug: "how-to-type-and-write-urdu-online", why: "If you write in both Urdu and English." },
    ],
  },
  {
    slug: "how-ai-image-generators-work",
    title: "How AI Image Generators Work, Explained in Simple Words",
    description: "How diffusion models turn text into pictures, why other approaches exist, how photo editing and inpainting work, a prompt checklist, and what to know about ownership.",
    date: "2026-12-10",
    updated: UPDATED,
    minutes: 8,
    sections: [
      { h: "From a sentence to a picture", p: [
        "Type \"a cat astronaut floating in space\" and a picture appears seconds later. It feels like magic, but it is a trained mathematical model. Knowing the basic idea helps you write better prompts and know what to expect." ],
        flow: { title: "The simple version", steps: ["Your prompt", "Text understanding", "Image generation", "Final picture"] } },
      { h: "Learning from pairs of pictures and text", p: [
        "Image models are trained on very large collections of images paired with text descriptions. They learn statistical links between words and visual patterns, such as what \"watercolour\" strokes tend to look like. The model does not keep a gallery to copy from; it keeps learned numbers that describe patterns, the way you can draw a house you have never seen, because you know what houses generally look like." ] },
      { h: "Starting from noise and cleaning it up", p: [
        "Most popular systems today use diffusion. During training, pictures are gradually covered in random noise until only static remains, and the model learns to reverse the process. IBM's overview describes this as training networks to progressively add noise to samples and then reverse it to generate images.",
        "To make a new picture, the system starts with random noise and removes it step by step. Because the starting noise is random, the same prompt can give a different result each time." ] },
      { h: "Diffusion is not the only approach", p: [
        "Diffusion is common, but it is not the only way to generate images. Research surveys also cover generative adversarial networks (GANs), variational autoencoders (VAEs), normalizing flows and autoregressive models, which build an image piece by piece. Different products may use different methods or combine them, and the companies do not always say which. The overall idea for you as a user stays similar: you describe, the system generates." ] },
      { h: "How your words steer the result", p: [
        "A text encoder turns your prompt into numbers that guide each cleaning step. The 2022 paper on latent diffusion by Rombach and colleagues, which underlies Stable Diffusion, added cross-attention layers so diffusion models could be conditioned on inputs such as text. It also works in a compressed space rather than on raw pixels, which made high-resolution generation far cheaper." ] },
      { h: "How photo editing and inpainting work", p: [
        "Photo editing tools use a related idea: they start from your photo instead of pure noise and change it toward your instruction. One common technique is inpainting. Hugging Face's documentation describes inpainting as replacing or editing specific areas of an image: you mark an area (a mask) and describe what should appear there, while the rest of the picture is kept. It is used to remove a defect or replace part of a scene.",
        "Results are not perfect: edges can look slightly different, and some tools redraw more than the area you chose. Always compare the edit with the original. Our [photo editor page](/ai/ai-photo-editor-free) explains what you can try." ] },
      { h: "A practical prompt checklist", p: [
        "Describe the subject, setting, style, light and mood. Change one thing at a time between tries so you learn what each word does. Use this checklist:" ],
        list: [
          "Subject: what is in the picture (for example, a red bicycle).",
          "Background: where it is (against a blue wooden door).",
          "Style: photograph, watercolour, flat illustration.",
          "Lighting: soft morning light, sunset, studio light.",
          "Composition: close-up, wide shot, empty space at the top.",
          "Important details: colours, number of objects, anything that must not appear.",
        ],
        example: {
          title: "Prompt improved in three steps",
          text: "1. \"A bike\"\n2. \"A red bicycle leaning against a blue wooden door\"\n3. \"A red bicycle leaning against a blue wooden door, soft morning light, watercolour style, plenty of empty space at the top\"\n\nEach step adds a detail the model would otherwise guess. Try it in our [free image generator](/ai/free-ai-image-generator) page.",
        } },
      { h: "Limits you will see", p: [
        "Generated images can have extra fingers, garbled text or odd proportions, and they can reflect biases in training data. The AI may misunderstand your instructions, draw details you did not ask for, or leave out something you did.",
        "Text inside pictures is a common weak spot. For example, if you ask for a shop sign that says \"Fresh Bread\", the letters may come out misspelled or jumbled, and the fix is often to add the text yourself in an editing app. Treat every result as a draft to inspect. Do not use generated images to mislead people, and do not make pictures of real people without their permission." ] },
      { h: "Who owns an AI picture? It depends on where you are", p: [
        "Copyright law differs between countries, and it is still developing. As one example, in January 2025 the US Copyright Office concluded that purely AI-generated output is protected only where a human determined sufficient expressive elements, and that prompts alone do not give enough control to make the user the author. That describes the US position only, and it is not a universal rule. Other countries take different approaches, and each service has its own terms of use that may also set what you can do with the images. Check your own country's law and the service's terms before selling or publishing images. This is general information, not legal advice." ] },
    ],
    sources: [
      { t: "IBM: What are diffusion models?", u: "https://www.ibm.com/think/topics/diffusion-models" },
      { t: "Rombach et al. (2022), High-Resolution Image Synthesis with Latent Diffusion Models", u: "https://arxiv.org/pdf/2112.10752" },
      { t: "Bond-Taylor et al., Deep Generative Modelling: A Comparative Review of VAEs, GANs, Normalizing Flows, Energy-Based and Autoregressive Models", u: "https://arxiv.org/pdf/2103.04922v3" },
      { t: "Hugging Face Diffusers documentation: Inpainting", u: "https://huggingface.co/docs/diffusers/using-diffusers/inpaint" },
      { t: "US Copyright Office: Part 2 of AI report (copyrightability), January 2025", u: "https://copyright.gov/newsnet/2025/1060.html" },
    ],
    related: [
      { slug: "how-to-write-better-ai-prompts", why: "General prompting habits that also help with pictures." },
      { slug: "how-to-check-ai-answers", why: "Why AI output, including images, needs checking." },
      { slug: "how-to-write-instagram-captions", why: "Add a caption that fits your picture." },
    ],
  },
  {
    slug: "how-to-type-and-write-urdu-online",
    title: "How to Type and Write Urdu on Your Phone and Computer",
    description: "Step-by-step instructions for adding an Urdu keyboard on Android, Samsung, iPhone and Windows, plus Roman Urdu to Urdu typing, punctuation, voice typing and troubleshooting.",
    date: "2026-12-11",
    updated: UPDATED,
    minutes: 9,
    sections: [
      { h: "Three ways people write Urdu online", p: [
        "People write Urdu in Urdu script (اردو), in Roman Urdu (Urdu in English letters, like \"aap kaise hain\"), or in a mix with English. Urdu script is best for formal writing and documents. Roman Urdu is quick for chatting but has no fixed spelling, so the same word may be written several ways.",
        "The steps below use the menu paths from each company's official help pages. Menu names change between phone models and software versions, so if yours differs, look for the nearest wording or search your settings for \"keyboard\"." ] },
      { h: "Add an Urdu keyboard on Android (Gboard)", p: [
        "Google's Gboard help page gives these steps. Install Gboard first if your phone does not already use it." ],
        list: [
          "Open Settings, then System, then Keyboard, then On-screen keyboard.",
          "Tap Gboard, then Languages.",
          "Pick Urdu and turn on the layout you want to use.",
          "Tap Done. Switch languages by tapping the globe key or holding the space bar.",
        ] },
      { h: "Add an Urdu keyboard on a Samsung phone", p: [
        "Samsung phones use the Samsung Keyboard by default. Samsung's support pages describe these steps:" ],
        list: [
          "Open Settings, then General management, then Samsung Keyboard settings.",
          "Tap Languages and types, then Manage input languages.",
          "Tap the switch next to Urdu (some languages show a download icon first).",
          "Back in any app, switch languages with the globe icon on the keyboard, or choose the Language switching method in the same menu.",
        ],
        after: [
          "If Urdu does not appear in the list, update your phone software in Settings, then Software update, because language availability can depend on region and version. You can also install Gboard and follow the Android steps above." ] },
      { h: "Add an Urdu keyboard on iPhone", p: [
        "Apple's iPhone guide says to go to Settings, then General, then Keyboard, then Keyboards, and tap Add New Keyboard, then choose a keyboard from the list. Choose Urdu. While typing, touch and hold the globe or keyboard icon to switch to another keyboard. Menu names can change slightly between iOS versions." ] },
      { h: "Type Urdu on a Windows computer", p: [
        "Microsoft documents that Windows lets you add and remove keyboard layouts in Settings, under Time & language." ],
        list: [
          "Open Settings, then Time & language, then Language & region.",
          "Add Urdu if it is not listed, or open its Options.",
          "Choose Add a keyboard and pick an Urdu layout.",
          "Switch layouts with Windows key + Space or the language button in the taskbar.",
        ] },
      { h: "Roman Urdu to Urdu: phonetic keyboards explained", p: [
        "A normal Urdu keyboard places Urdu letters on the keys, so you must learn where each letter is. A phonetic (transliteration) keyboard lets you type Roman letters, such as \"shukriya\", and converts them into Urdu script, so you do not have to learn a new layout. Both give the same Urdu text; the phonetic one is easier to start with but its suggestions can be wrong, so read the result.",
        "On Android, Google says Gboard includes a QWERTY layout for transliteration, and lists Urdu among the languages with transliteration support. Google Input Tools, used in a browser, also lists transliteration for Urdu: you type phonetically in Latin letters and choose from word candidates. On Windows, Microsoft's help page explains how to add keyboard layouts, but we have not found a Microsoft page that documents a phonetic Urdu layout, so the easiest phonetic route on a computer is a browser-based tool. Third-party phonetic keyboards you download can see what you type, so read the app's privacy policy and avoid typing passwords with them." ],
        table: {
          caption: "A typing demonstration (suggestions vary by keyboard, so always read the result)",
          head: ["You type (Roman Urdu)", "Urdu you may get", "Meaning"],
          rows: [
            ["aap kaise hain", "آپ کیسے ہیں", "How are you?"],
            ["shukriya", "شکریہ", "Thank you"],
            ["tumhara naam kia hai", "تمہارا نام کیا ہے۔", "What is your name?"],
          ],
        } },
      { h: "Urdu punctuation and right-to-left text", p: [
        "Urdu is written right to left and has its own punctuation marks. Using them makes documents and messages look correct. If you type a Latin full stop, question mark or comma, they may appear in the wrong form or the wrong place." ],
        table: {
          caption: "Common Urdu punctuation",
          head: ["Mark", "Name", "Example"],
          rows: [
            ["۔", "Full stop", "میں کل آؤں گا۔"],
            ["،", "Comma", "آم، سیب اور کیلا"],
            ["؟", "Question mark", "آپ کا نام کیا ہے؟"],
            ["؛", "Semicolon", "وقت کم تھا؛ کام زیادہ"],
          ],
        },
        after: [
          "When you mix English words or numbers into an Urdu sentence, the order of the pieces can look jumbled in some apps. Setting the paragraph direction to right-to-left usually fixes it. Both Western digits (123) and Urdu digits (۱۲۳) are seen, so follow the style of your document and keep it consistent." ] },
      { h: "Voice typing and translation", p: [
        "Voice typing can be faster than typing, but support for Urdu depends on your device, keyboard and settings, so test it before you rely on it. Speak at a normal pace and re-read the result, because names and technical words are often misheard.",
        "AI tools can translate or draft Urdu messages, for example a polite message to a teacher, and can give the Roman Urdu version too. Machine translation can choose unnatural words, especially in formal letters, so ask a fluent speaker to check anything important. You can try it in our [Urdu AI chat](/ai/free-ai-chat-urdu)." ],
        example: {
          title: "Prompt for a polite message",
          text: "\"Write a short, respectful message in Urdu to my teacher asking for one more day to submit my assignment because I was ill. Then give the Roman Urdu version.\"",
        } },
      { h: "Troubleshooting common problems", p: [
        "If something goes wrong, match your problem to the table:" ],
        table: {
          caption: "Common Urdu typing problems and fixes",
          head: ["Problem", "Likely cause", "What to try"],
          rows: [
            ["The Urdu keyboard does not appear", "The language or layout was not switched on, or the keyboard app is out of date", "Re-check the steps for your device. On Samsung, look under Manage input languages and update the phone software. On Windows, add the language first, then the keyboard. Try Gboard as an alternative."],
            ["Letters look separate instead of joined, or boxes appear", "The app or font does not support Urdu joining properly", "Try another app or browser. Use a font made for Urdu, such as Noto Nastaliq Urdu, which Keyman's help recommends for Windows and the web."],
            ["Text runs in the wrong direction or punctuation jumps", "The paragraph is set to left-to-right", "Set the paragraph direction to right-to-left in the app (in Word, use the right-to-left button on the Home tab, which appears once an Urdu keyboard is added)."],
            ["Voice typing does not recognise Urdu", "The voice language is not Urdu, or Urdu is not supported on this device or app", "Check the voice or dictation language in your keyboard settings, test a short sentence, and fall back to typing if it is unsupported."],
          ],
        } },
      { h: "Habits for clear Urdu writing", p: [
        "Use short sentences and correct punctuation. When you mix English words into Urdu text, keep the mixing consistent. Write one short diary entry in Urdu a day and your speed and confidence will improve quickly. For caption ideas in Urdu, see the [Instagram captions guide](/guides/how-to-write-instagram-captions)." ] },
    ],
    sources: [
      { t: "Google Gboard Help: Type in a different language", u: "https://support.google.com/gboard/answer/7068494" },
      { t: "Google blog: Gboard for Android gets new languages and tools (transliteration, including Urdu)", u: "https://blog.google/products-and-platforms/products/search/gboard-android-gets-new-languages-and-tools/" },
      { t: "Google Input Tools: Supported languages (Urdu transliteration)", u: "https://www.google.com/intl/en-GB/inputtools/help/languages.html" },
      { t: "Google Input Tools: How transliteration works", u: "https://www.google.com/intl/en-GB/inputtools/services/features/transliteration.html" },
      { t: "Samsung Support: Adjust keyboard settings on your Galaxy phone or tablet", u: "https://www.samsung.com/us/support/answer/ANS10001592" },
      { t: "Apple Support: Add or change keyboards on iPhone", u: "https://support.apple.com/en-ph/guide/iphone/iph73b71eb/ios" },
      { t: "Microsoft Support: Manage the language and keyboard/input layout settings in Windows", u: "https://support.microsoft.com/en-us/help/4496404" },
      { t: "Keyman Help: Urdu keyboard (recommended font)", u: "https://help.keyman.com/keyboard/kbdurdu" },
    ],
    related: [
      { slug: "how-to-write-instagram-captions", why: "Captions in Urdu script or Roman Urdu." },
      { slug: "how-to-write-better-ai-prompts", why: "Ask for Urdu and Roman Urdu versions of a message." },
      { slug: "how-to-learn-english-faster", why: "For readers who write in both languages." },
    ],
  },
];
