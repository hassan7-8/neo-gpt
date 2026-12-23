import type { Article } from "./articles";

export const MORE: Article[] = [
  {
    slug: "how-to-write-a-professional-email",
    title: "How to Write a Professional Email: Structure, Tone and Examples",
    description: "A step-by-step method for emails that get answered: subject lines, greetings, the opening line, tone, and two complete examples.",
    date: "2026-12-07",
    updated: "2026-12-23",
    minutes: 6,
    sections: [
      { h: "The pattern behind almost every good email", p: [
        "University writing centres and workplace guides describe the same structure: a specific subject line, a greeting, a clear statement of why you are writing, the details the reader needs, and a polite close. Learn that pattern once and you can write most emails in a few minutes." ] },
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
      { h: "Two complete examples you can adapt", p: [
        "Both are invented samples to show structure. Change the details to fit your situation." ],
        example: {
          title: "Request for a reference letter",
          text: "Subject: Reference letter request, due 20 December\n\nDear Mr Raza,\n\nI hope you are well. I am applying for the Merit Scholarship and would be grateful if you could write a short reference letter by 20 December. I have attached my CV and the scholarship criteria.\n\nPlease tell me if you need anything else from me. Thank you for your time.\n\nKind regards,\nSara Ahmed\n0300 0000000",
        } },
      { h: "Follow-up email after no reply", p: [
        "If you have not heard back after a reasonable wait (a few working days for most requests), send one short follow-up in the same thread:" ],
        example: {
          title: "Polite follow-up",
          text: "Subject: Re: Reference letter request, due 20 December\n\nDear Mr Raza,\n\nI wanted to check whether you had a chance to see my request below. The deadline is 20 December, so I am happy to send any extra details that would help.\n\nThank you,\nSara",
        } },
      { h: "Last check before you send", p: [
        "Check the recipient address, the spelling of names, and that the file you mention is actually attached. Avoid \"Reply All\" unless everyone needs the answer. If you used an AI assistant to draft, edit the result so it sounds like you and every fact in it is correct." ] },
    ],
    sources: [
      { t: "Purdue OWL: Email etiquette", u: "https://owl.purdue.edu/owl/general_writing/academic_writing/email_etiquette.html" },
      { t: "MIT Communication Lab: Professional email", u: "https://mitcommlab.mit.edu/be/commkit/professional-email" },
    ],
  },
  {
    slug: "time-management-for-students",
    title: "Time Management for Students: 7 Methods That Really Work",
    description: "Seven free time-management methods for students, including the Pomodoro technique and backward planning, with exact steps and a sample day.",
    date: "2026-12-08",
    updated: "2026-12-23",
    minutes: 7,
    sections: [
      { h: "Why time seems to disappear", p: [
        "Most students do not lack hours; they lose them in small pieces: unclear tasks, constant phone checks and big jobs left to the last night. Good time management means deciding in advance what matters and protecting time for it. None of the methods below needs an app or money." ] },
      { h: "1. Keep one capture list", p: [
        "Write every task, deadline and exam date in one place, a notebook or a notes app. Spend two minutes each evening choosing tomorrow's tasks from it. Writing things down means you no longer need to hold them in your head." ] },
      { h: "2. Pick three priorities a day", p: [
        "Choose the three tasks that matter most tomorrow and do them first. Two questions help: What has the nearest deadline? What will be hardest to catch up on later? Anything extra is a bonus, not an obligation." ] },
      { h: "3. Use the Pomodoro technique", p: [
        "Francesco Cirillo developed this method as a university student in the late 1980s, using a tomato-shaped kitchen timer (pomodoro is Italian for tomato). The standard version is 25 minutes of focused work followed by a 5 minute break, with a longer break after four rounds. Cirillo's rules also say a Pomodoro is not split: if you are interrupted, you restart the round." ],
        list: [
          "Choose one task and set a timer for 25 minutes.",
          "Work on only that task. Keep your phone out of reach.",
          "When the timer rings, stop and take 5 minutes away from the screen.",
          "After four rounds take a longer break, 15 to 30 minutes.",
        ] },
      { h: "4. Plan backwards from the deadline", p: [
        "Start from the due date and work backwards, putting each mini-deadline in your calendar." ],
        example: {
          title: "Essay due on the 20th",
          text: "12th: research finished, five sources saved\n14th: outline done\n16th: first draft finished\n18th: edit with fresh eyes, check references\n19th: final read-through and submit early if allowed\n\nThe big task becomes five small ones, and the last night is a buffer rather than a panic.",
        } },
      { h: "5. Use your best hours for the hardest work", p: [
        "Notice when you think most clearly, and give that window to difficult subjects. Use lower-energy hours for easy jobs such as tidying notes. Put class times, study blocks, meals, exercise and rest in a weekly timetable so your days are predictable." ] },
      { h: "6. Protect sleep and say no sometimes", p: [
        "The CDC recommends 8 to 10 hours of sleep a night for ages 13 to 17 and 7 or more hours for adults. Giving up sleep to study more usually costs more than it gains. It is also acceptable to decline an extra activity when an exam is close; plan some free time so rest does not turn into guilt." ] },
      { h: "7. Review every Sunday", p: [
        "Spend ten minutes each week asking three questions: What did I finish? What kept slipping? What will I change next week? If Thursdays are always overloaded, move work earlier. Start with one or two methods rather than all seven; a small habit you keep is better than a perfect plan you abandon." ] },
    ],
    sources: [
      { t: "Francesco Cirillo, The Pomodoro Technique (publisher page)", u: "https://www.penguinrandomhouse.com/books/555557/the-pomodoro-technique-by-francesco-cirillo/9781524760700/" },
      { t: "CDC: About Sleep", u: "https://www.cdc.gov/sleep/about/" },
    ],
  },
  {
    slug: "how-to-learn-english-faster",
    title: "How to Learn English Faster: 10 Daily Habits for Beginners and Intermediate Learners",
    description: "Daily habits for listening, reading, speaking and writing, with a 30-minute routine and a vocabulary method you can start today.",
    date: "2026-12-09",
    updated: "2026-12-23",
    minutes: 7,
    sections: [
      { h: "Little and often beats a long weekend session", p: [
        "Language is built through repeated exposure. The British Council's LearnEnglish team advises reading and listening to English regularly and taking every chance to speak. Short daily practice fits that advice better than one long session a week." ] },
      { h: "A 30-minute daily routine", p: [
        "You can split your half hour like this and change it to suit your level:" ],
        list: [
          "10 minutes listening: a short video or podcast about something you like. Replay one minute and write three new words.",
          "10 minutes reading: a short article or graded reader. Guess new words from context before you check a dictionary.",
          "5 minutes speaking: say aloud what you did today, or record a one-minute voice note and listen back.",
          "5 minutes writing: three to five simple sentences in a diary.",
        ] },
      { h: "Listen to things you actually enjoy", p: [
        "Start with subtitles, then try without. Aim for the main idea first and do not stop for every word. Listening to the same short clip again the next day shows you how much you have gained." ] },
      { h: "Read for the story, not for the dictionary", p: [
        "Teachers writing for the British Council's TeachingEnglish site recommend extensive reading, which means reading a lot at a comfortable level, and advise not to worry about every unknown word. Choose topics you like, and after reading pick just one or two words to look up." ] },
      { h: "Speak even when you are alone", p: [
        "The British Council's speaking advice is that the most powerful way to improve speaking is to use it, and suggests recording yourself. Describe your day aloud, then listen and fix one mistake at a time. If you can, find a language partner for a weekly conversation. Stay safe when meeting people online." ] },
      { h: "Learn words in phrases", p: [
        "Learn useful chunks such as \"make a decision\", \"take a break\" and \"look forward to\" instead of single words. Write each new phrase in a sentence about your own life, which makes it easier to remember. Review new phrases after a day, a few days and a week." ],
        example: {
          title: "Vocabulary card",
          text: "Phrase: look forward to\nMeaning: feel happy about something that will happen\nMy sentence: I look forward to the weekend because I am visiting my cousins.\nCommon mistake: after \"to\" use -ing, not the base verb (look forward to seeing, not to see).",
        } },
      { h: "Use AI as a tutor, with a dictionary beside it", p: [
        "An assistant can explain a grammar rule with examples, make practice sentences, or correct a paragraph and say why. Compare explanations with a good dictionary or textbook, since AI can be wrong. Changing your phone's language to English adds free daily exposure." ] },
      { h: "Track progress you can see", p: [
        "Save a one-minute recording this week and another in a month. Note days practised and phrases learned. Progress can feel slow and then jump, and a visible record keeps you going." ] },
    ],
    sources: [
      { t: "British Council LearnEnglish: Improve your English level", u: "https://learnenglish.britishcouncil.org/level/improve-your-english-level" },
      { t: "TeachingEnglish (British Council): Habit formation, 5-minute tips for improving your English", u: "https://www.teachingenglish.org.uk/professional-development/teachers/knowing-subject/habit-formation-5-minute-tips-improving-your" },
    ],
  },
  {
    slug: "how-ai-image-generators-work",
    title: "How AI Image Generators Work, Explained in Simple Words",
    description: "How diffusion models turn text into pictures, why results vary, how to write better image prompts, and what the law currently says about ownership.",
    date: "2026-12-10",
    updated: "2026-12-23",
    minutes: 7,
    sections: [
      { h: "From a sentence to a picture", p: [
        "Type \"a cat astronaut floating in space\" and a picture appears seconds later. It feels like magic, but it is a trained mathematical model. Knowing the basic idea helps you write better prompts and know what to expect." ] },
      { h: "Learning from pairs of pictures and text", p: [
        "Image models are trained on very large collections of images paired with text descriptions. They learn statistical links between words and visual patterns, such as what \"watercolour\" strokes tend to look like. The model does not keep a gallery to copy from; it keeps learned numbers that describe patterns, the way you can draw a house you have never seen, because you know what houses generally look like." ] },
      { h: "Starting from noise and cleaning it up", p: [
        "Most popular systems use diffusion. During training, pictures are gradually covered in random noise until only static remains, and the model learns to reverse the process. IBM's overview describes this as training networks to progressively add noise to samples and then reverse it to generate images.",
        "To make a new picture, the system starts with random noise and removes it step by step. Because the starting noise is random, the same prompt can give a different result each time." ] },
      { h: "How your words steer the result", p: [
        "A text encoder turns your prompt into numbers that guide each cleaning step. The 2022 paper on latent diffusion by Rombach and colleagues, which underlies Stable Diffusion, added cross-attention layers so diffusion models could be conditioned on inputs such as text. It also works in a compressed space rather than on raw pixels, which made high-resolution generation far cheaper.",
        "Photo editing tools use a related idea: they start from your photo instead of pure noise and change it toward your instruction." ] },
      { h: "Writing better image prompts", p: [
        "Describe the subject, setting, style, light and mood. Change one thing at a time between tries so you learn what each word does." ],
        example: {
          title: "Prompt improved in three steps",
          text: "1. \"A bike\"\n2. \"A red bicycle leaning against a blue wooden door\"\n3. \"A red bicycle leaning against a blue wooden door, soft morning light, watercolour style, plenty of empty space at the top\"\n\nEach step adds a detail the model would otherwise guess.",
        } },
      { h: "Limits and rules to respect", p: [
        "Generated images can have extra fingers, garbled text or odd proportions, and they can reflect biases in training data. Do not use them to mislead people, and do not make pictures of real people without their permission.",
        "On ownership: in January 2025 the US Copyright Office concluded that purely AI-generated output is protected only where a human determined sufficient expressive elements, and that prompts alone do not give enough control to make the user the author. Other countries differ, and each service has its own terms, so check both before selling or publishing images. This is general information, not legal advice." ] },
    ],
    sources: [
      { t: "IBM: What are diffusion models?", u: "https://www.ibm.com/think/topics/diffusion-models" },
      { t: "Rombach et al. (2022), High-Resolution Image Synthesis with Latent Diffusion Models", u: "https://arxiv.org/pdf/2112.10752" },
      { t: "US Copyright Office: Part 2 of AI report (copyrightability), January 2025", u: "https://copyright.gov/newsnet/2025/1060.html" },
    ],
  },
  {
    slug: "how-to-type-and-write-urdu-online",
    title: "How to Type and Write Urdu on Your Phone and Computer",
    description: "Step-by-step instructions for adding an Urdu keyboard on Android, iPhone and Windows, plus Roman Urdu, voice typing and tips for checking translations.",
    date: "2026-12-11",
    updated: "2026-12-23",
    minutes: 6,
    sections: [
      { h: "Three ways people write Urdu online", p: [
        "People write Urdu in Urdu script (اردو), in Roman Urdu (Urdu in English letters, like \"aap kaise hain\"), or in a mix with English. Urdu script is best for formal writing and documents. Roman Urdu is quick for chatting but has no fixed spelling, so the same word may be written several ways." ] },
      { h: "Add an Urdu keyboard on Android", p: [
        "Google's Gboard help page gives these steps (menu names can vary by phone brand):" ],
        list: [
          "Open Settings, then System, then Keyboard, then On-screen keyboard.",
          "Tap Gboard, then Languages.",
          "Tap Add keyboard and choose Urdu.",
          "Pick a layout and tap Done. Switch languages by tapping the globe key or holding the space bar.",
        ] },
      { h: "Add an Urdu keyboard on iPhone", p: [
        "Go to Settings, then General, then Keyboard, then Keyboards, then Add New Keyboard, and choose Urdu. Switch between keyboards with the globe key on the keyboard. These menu names can change slightly between iOS versions." ] },
      { h: "Type Urdu on a Windows computer", p: [
        "Microsoft documents that Windows lets you add and remove keyboard layouts in Settings, under Time & language." ],
        list: [
          "Open Settings, then Time & language, then Language & region.",
          "Add Urdu if it is not listed, or open its Options.",
          "Choose Add a keyboard and pick an Urdu layout.",
          "Switch layouts with Windows key + Space or the language button in the taskbar.",
        ] },
      { h: "A note on phonetic typing", p: [
        "Windows' built-in Urdu layout is not phonetic, so letters are not placed to match English sounds, according to Microsoft community answers. If you prefer typing Roman letters that turn into Urdu, you need a separate phonetic keyboard. Third-party keyboards can see what you type, so read the app's privacy policy and avoid typing passwords with them.",
        "Urdu runs right to left. If a line shows in the wrong order, check the text direction setting of the app." ] },
      { h: "Voice typing and translation", p: [
        "Voice typing can be faster than typing, but support for Urdu depends on your device, browser and settings, so test it before you rely on it. Speak at a normal pace and re-read the result, because names and technical words are often misheard.",
        "AI tools can translate or draft Urdu messages, for example a polite message to a teacher, and can give the Roman Urdu version too. Machine translation can choose unnatural words, especially in formal letters, so ask a fluent speaker to check anything important." ],
        example: {
          title: "Prompt for a polite message",
          text: "\"Write a short, respectful message in Urdu to my teacher asking for one more day to submit my assignment because I was ill. Then give the Roman Urdu version.\"",
        } },
      { h: "Habits for clear Urdu writing", p: [
        "Use short sentences and correct punctuation. When you mix English words into Urdu text, keep the mixing consistent. Write one short diary entry in Urdu a day and your speed and confidence will improve quickly." ] },
    ],
    sources: [
      { t: "Google Gboard Help: Type in a different language", u: "https://support.google.com/gboard/answer/7068494" },
      { t: "Microsoft Support: Manage language and keyboard/input layout settings in Windows", u: "https://support.microsoft.com/en-us/help/4496404" },
      { t: "Microsoft Community: Urdu phonetic keyboard in Windows 10 not available", u: "https://answers.microsoft.com/en-us/windows/forum/all/urdu-phonetic-keyboard-in-windows-10-not-available/b205da6b-27e5-4405-9957-bd08833e4e03" },
      { t: "AARP: Changing keyboards on iPhone and Android", u: "https://www.aarp.org/personal-technology/tech-guru-phone-keyboards/" },
    ],
  },
];
