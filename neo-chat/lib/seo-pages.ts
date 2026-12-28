export type SeoPage = {
  slug: string;
  title: string; // <title> (the site name is added automatically)
  h1: string;
  description: string;
  intro: string;
  points: string[];
  prompts: string[];
  faq: [string, string][];
  related: string[];
  tips: string[];
  /** Extra written sections shown after the tips. */
  extra?: { h: string; p: string[] }[];
};

export const SEO_PAGES: SeoPage[] = [
  {
    slug: "free-ai-chat-urdu",
    title: "Free AI Chat in Urdu and English",
    h1: "Free AI chat in Urdu and English",
    description: "Chat with a free AI assistant in Urdu, Roman Urdu or English. Ask questions, get homework help, write messages and translate. No download needed.",
    intro: "Cheap Mind AI answers in the language you write in. Type in Urdu script, Roman Urdu or English and get a clear reply, right in your browser on your phone or computer.",
    points: ["Replies in Urdu, Roman Urdu or English, matching how you write", "Voice typing, including Urdu, and read-aloud for replies", "Translate between Urdu and English in one message", "Works on mobile and desktop, no app to install", "Free to start, with an optional free account for more features"],
    prompts: ["Translate to Urdu: Good morning, how are you?", "Mujhe aik polite email likhna hai boss ko chutti ke liye", "Explain photosynthesis in simple Urdu"],
    faq: [
      ["Is the Urdu AI chat really free?", "Yes. You can try it as a guest with a small free allowance, and a free account unlocks more."],
      ["Can I write in Roman Urdu?", "Yes. Write the way you normally text, such as Roman Urdu, and the AI understands and replies in a matching style."],
      ["Does it work on my phone?", "Yes. Open the website in your phone browser. You can also add it to your home screen like an app."],
      ["Can it listen to my voice?", "Yes. Tap the microphone and speak. Voice input depends on your browser and the voices on your device."],
    ],
    related: ["ai-homework-helper", "ai-caption-writer"],
    tips: ["Write the way you normally would. If you mix Urdu and English, the AI usually follows your style. If you want a different language or tone in the reply, say so in the same message, for example: 'Reply in simple Urdu script.'", "For important or formal text, such as a letter to a school or an office, ask for a draft and then read it carefully yourself. Machine-written Urdu can sound stiff or choose an unusual word, so a fluent speaker should check anything that really matters.", "Voice typing depends on your browser and device. Chrome and Edge usually work best. If it does not recognise your speech, speak slowly in a quiet place or type the first sentence yourself."],
    extra: [
      { h: "Urdu script or Roman Urdu?", p: ["Use Urdu script (اردو) for letters, school work, formal messages and anything that will be read aloud. Use Roman Urdu (Urdu in English letters) for quick chats, or when your keyboard has no Urdu layout. Both work; pick the one your reader finds easiest.", "You can choose the reply style yourself. Write 'Reply in Urdu script', 'Roman Urdu mein jawab do' or 'Reply in English' in your message, or set a preferred language in your free profile so you do not need to repeat it."] },
      { h: "What guests can use and what needs an account", p: ["FREE_ACCESS"] },
    ],
  },
  {
    slug: "free-ai-image-generator",
    title: "Free AI Image Generator Online",
    h1: "Free AI image generator: describe it, see it",
    description: "Turn a sentence into a picture with a free AI image generator. Choose a style, create art, posters and ideas in seconds, right in your browser.",
    intro: "Tap Nano Image, describe what you imagine, and Cheap Mind AI creates the picture. Pick a style such as realistic, anime, 3D or watercolor, then save the result.",
    points: ["Create a picture from a short description", "Style presets: realistic, anime, 3D, watercolor and more", "Download your pictures to share", "No design skills or software needed", "Free account needed for image creation"],
    prompts: ["A cat astronaut floating in space, realistic", "A cozy village at sunset, watercolor", "A minimal logo idea for a bakery called Fresh Crumb"],
    faq: [
      ["Is the AI image generator free?", "Yes, with a free account. We set no daily picture count today, but the service can be busy at times, so you may be asked to wait."],
      ["Do I need to install anything?", "No. It runs in your browser."],
      ["Can I choose a style?", "Yes. Pick a style chip before you send your description."],
      ["Who owns the pictures I make?", "We cannot promise ownership or unrestricted commercial use. Personal use is usually fine, but AI models have their own terms and pictures can resemble existing work, so check the rules before you sell or publish a picture."],
    ],
    related: ["ai-photo-editor-free", "ai-caption-writer"],
    tips: ["Describe the subject first, then the place, then the style. For example: 'a small wooden boat on a calm lake at sunrise, watercolor.' Short, concrete descriptions usually beat long, vague ones.", "AI pictures can contain mistakes such as strange hands or unreadable lettering. If a result is not right, change one detail at a time and try again instead of rewriting the whole description.", "Do not ask for pictures of real people without their permission, and do not use the tool for sexual, hateful or deceptive images. Requests like that are blocked. Check the rules that apply before you use a picture commercially."],
    extra: [
      { h: "What is Nano Image?", p: ["Nano Image is the picture-making option inside Cheap Mind AI. It is not a separate app: switch on the Nano Image button in the chat, describe your picture, and send."] },
      { h: "Account and limits", p: ["FREE_ACCESS"] },
      { h: "What you can do with the pictures", p: ["For most personal uses, such as a school project, a social post or an idea board, generated pictures are fine to use. We cannot promise that you own them or that you may use them commercially without limits: the AI models behind the tool have their own terms, a picture can resemble an existing work, and logos, brand names and real people carry rights of their own. Before you sell a picture or print it on products, check the terms that apply and avoid anything that copies someone else's work. Pictures carry an invisible Cheap Mind AI mark that shows where they came from."] },
    ],
  },
  {
    slug: "ai-photo-editor-free",
    title: "Free AI Photo Editor and Virtual Try-On",
    h1: "Free AI photo editor: change your photo with words",
    description: "Upload a photo and tell the AI what to change: background, style, outfit or a virtual try-on. Free AI photo editing in your browser.",
    intro: "Upload a photo, write what you want changed, and the AI edits it for you. Try a new background, a different style, or see how an outfit might look.",
    points: ["Edit a photo by describing the change", "Virtual try-on style edits with two photos", "Quick tools: background, style, clean-up and more", "Your uploaded copy is deleted by your browser once the edit has loaded", "Free account needed for photo edits"],
    prompts: ["Change the background to a beach at sunset", "Make this photo look like a pencil sketch", "Put the jacket from photo 2 on the person in photo 1"],
    faq: [
      ["Is the AI photo editor free?", "Yes, with a free account. Guests cannot edit photos. We set no daily edit count today, but the service can be busy at times."],
      ["What happens to my uploaded photo?", "It is sent to the image service to make your edit, and your browser deletes the uploaded copy once the result has loaded. If you close the page too early, email us and we will remove it."],
      ["Can it try clothes on a person?", "It can attempt a virtual try-on with two photos. Results vary, so try a clear, well-lit photo."],
      ["What photo types work best?", "Clear, well-lit photos where the subject is easy to see."],
    ],
    related: ["free-ai-image-generator", "ai-caption-writer"],
    tips: ["Use a clear, well-lit photo where the subject is easy to see, and give one clear instruction at a time, such as 'replace the background with a green park.' Several small edits usually work better than one huge change.", "For a virtual try-on, upload a photo of the person first and a photo of the clothing second, then describe how they should be combined. Results can vary, so treat them as a preview and not a perfect fitting.", "Only edit photos you have the right to use. Do not edit other people's photos without their permission. Your uploaded photo is used only for your edit, and your browser deletes the uploaded copy once the result has loaded."],
    extra: [
      { h: "Two-photo try-on: which photo goes first", p: ["Upload the photo of the person first (photo 1). Upload the clothing or the item second (photo 2). Then describe the result, for example: 'Put the jacket from photo 2 on the person in photo 1.' With a single photo, just upload it and describe the change."] },
      { h: "What happens to your photo", p: ["Your photo is uploaded to a temporary folder and sent to the image service to make your edit. Your browser deletes the uploaded copy as soon as the edited picture has loaded. If you close the page too early, the copy can stay until we remove it; email us and we will delete it. We do not keep the edited picture. See the Privacy Policy for the full details."] },
      { h: "Account and limits", p: ["FREE_ACCESS"] },
    ],
  },
  {
    slug: "ai-homework-helper",
    title: "AI Homework and Study Helper",
    h1: "AI homework and study helper",
    description: "Get simple explanations, study plans and practice questions from a free AI study helper. Works in English and Urdu.",
    intro: "Stuck on a topic? Ask Cheap Mind AI to explain it simply, make a revision plan, or quiz you. Choose the Study Buddy helper for a patient, step-by-step style.",
    points: ["Explains topics in simple words, in English or Urdu", "Makes day-by-day revision plans for exams", "Creates practice questions on any topic", "Helps you fix the English in essays and emails", "Always check important facts with your teacher or textbook"],
    prompts: ["Explain photosynthesis simply, with an example", "Make a 7-day study plan for my exams", "Give me 5 practice questions on fractions"],
    faq: [
      ["Can the AI do my homework for me?", "It is best used to understand a topic and check your work. Learning the idea yourself is what helps in the exam."],
      ["Is the answer always correct?", "No AI is always right. Double-check important facts, numbers and dates."],
      ["Can it explain in Urdu?", "Yes. Ask for an Urdu or Roman Urdu explanation."],
      ["Is it free for students?", "Yes. Guests get a few free messages per hour and a free account adds more. See the free access section above."],
      ["What is different about Study Buddy?", "It is a helper mode of the same AI that explains slowly, step by step, and checks your understanding."],
    ],
    related: ["free-ai-chat-urdu", "ai-cv-maker"],
    tips: ["Tell the AI your level and what you already know, for example: 'I am in class 9 and I understand addition of fractions but not subtraction.' The explanation will then match your level.", "After you read an explanation, close the page and try to explain the idea in your own words, or ask the AI to quiz you with three questions. Testing yourself is one of the best ways to remember what you learn.", "Use the AI to understand the method, then do your own homework. Your teachers can tell the difference, and you will need the skill in the exam. Always check facts, numbers and formulas against your textbook."],
    extra: [
      { h: "What is Study Buddy?", p: ["Study Buddy is a helper button above the chat box. It is the same AI as the normal chat, but it is asked to explain slowly, in small steps, in simple words, and to check that you understood. Ordinary chat is better for quick facts; Study Buddy is better when you are stuck and want to learn the method."] },
      { h: "Free access", p: ["FREE_ACCESS"] },
      { h: "Check the working", p: ["AI can make mistakes in maths and science, including steps that look right but are wrong. Redo the calculation yourself, compare formulas with your textbook, and ask your teacher about anything that matters for an exam or a grade."] },
    ],
  },
  {
    slug: "ai-cv-maker",
    title: "Write a CV and Cover Letter with AI",
    h1: "Write your CV and cover letter with AI",
    description: "Get help writing a clear CV, cover letter and interview answers with a free AI assistant. Ask it to interview you and build your CV step by step.",
    intro: "Tell Cheap Mind AI about your studies and experience and it helps you write a tidy CV, a cover letter, and practice answers for interviews. Try the Interview Coach helper.",
    points: ["Builds a CV from your answers, step by step", "Writes a short cover letter for a specific job", "Practices common interview questions with you", "Improves the English in your application", "Copy the text into your own document and format it"],
    prompts: ["Make my CV: ask me what you need to know", "Write a cover letter for a junior accountant job", "Interview me for a customer support role"],
    faq: [
      ["Does it make a finished CV file?", "It writes the text. Copy it into Word, Docs or any CV template you like."],
      ["Is my information stored?", "Saved chats are kept in your own account. Do not share anything you want to keep private."],
      ["Can it help with interview questions?", "Yes. Ask it to play the interviewer and give you feedback."],
      ["Is it free?", "Yes, it is free to start."],
    ],
    related: ["ai-homework-helper", "free-ai-chat-urdu"],
    tips: ["Start by telling the AI the job you want, then your education, skills and any experience, projects or volunteering. It can then write bullet points that show results, such as 'handled about 40 customer calls a day.'", "Keep your CV honest and short, usually one page. Remove anything you cannot talk about confidently in an interview, and check dates, names and spelling yourself before you send it.", "Practise out loud. Ask the AI to act as the interviewer, answer in your own words, and then ask what could be clearer. Do not memorise AI-written answers word for word; use them as a guide."],
    extra: [
      { h: "Free access", p: ["FREE_ACCESS"] },
    ],
  },
  {
    slug: "ai-caption-writer",
    title: "Free AI Caption and Bio Writer",
    h1: "Free AI caption and bio writer",
    description: "Write Instagram captions, short bios and posts with a free AI assistant. Get several options in different tones in seconds.",
    intro: "Give a short description of your photo or post and get a few caption options in the tone you pick: fun, calm, professional or short.",
    points: ["Several caption options at once", "Choose the tone: friendly, playful, professional or brief", "Writes short bios and post ideas", "Works in English, Urdu and Roman Urdu", "Copy and paste straight into your app"],
    prompts: ["Write 3 Instagram captions for a sunset photo", "Write a short bio for a photographer", "Give me 5 post ideas for a small bakery"],
    faq: [
      ["Is it free?", "Yes, free to start."],
      ["Can it write in Urdu?", "Yes, in Urdu script or Roman Urdu."],
      ["Can I choose the tone?", "Yes. Set a preferred tone in your profile, or just say it in your message."],
      ["Does it make hashtags?", "Yes. Ask for hashtags and it will suggest some."],
    ],
    related: ["free-ai-image-generator", "free-ai-chat-urdu"],
    tips: ["Give the AI the mood and the audience, for example: 'a calm, short caption for a sunset photo, for friends.' Ask for three or five options, then pick one and change it so that it sounds like you.", "Keep hashtags relevant. A few specific tags that describe the photo or place work better than a long list of general ones.", "Read every caption before you post it. Make sure it fits the photo, is respectful to the people in it, and does not include facts you are not sure about."],
    extra: [
      { h: "Free access", p: ["FREE_ACCESS"] },
    ],
  },
];

export const pageBySlug = (slug: string) => SEO_PAGES.find((p) => p.slug === slug);
