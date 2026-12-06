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
      ["Is the AI image generator free?", "Yes, it is free to use with a free account."],
      ["Do I need to install anything?", "No. It runs in your browser."],
      ["Can I choose a style?", "Yes. Pick a style chip before you send your description."],
      ["Who owns the pictures I make?", "Check the rules that apply to your use. AI pictures can have limits for commercial use, so review them before selling or publishing."],
    ],
    related: ["ai-photo-editor-free", "ai-caption-writer"],
  },
  {
    slug: "ai-photo-editor-free",
    title: "Free AI Photo Editor and Virtual Try-On",
    h1: "Free AI photo editor: change your photo with words",
    description: "Upload a photo and tell the AI what to change: background, style, outfit or a virtual try-on. Free AI photo editing in your browser.",
    intro: "Upload a photo, write what you want changed, and the AI edits it for you. Try a new background, a different style, or see how an outfit might look.",
    points: ["Edit a photo by describing the change", "Virtual try-on style edits with two photos", "Quick tools: background, style, clean-up and more", "Your uploaded photo is deleted after the edit", "Free account needed for photo edits"],
    prompts: ["Change the background to a beach at sunset", "Make this photo look like a pencil sketch", "Put the jacket from photo 2 on the person in photo 1"],
    faq: [
      ["Is the AI photo editor free?", "Yes, with a free account."],
      ["What happens to my uploaded photo?", "It is used only for your edit and then removed from our storage."],
      ["Can it try clothes on a person?", "It can attempt a virtual try-on with two photos. Results vary, so try a clear, well-lit photo."],
      ["What photo types work best?", "Clear, well-lit photos where the subject is easy to see."],
    ],
    related: ["free-ai-image-generator", "ai-caption-writer"],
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
      ["Is it free for students?", "Yes. It is free to start."],
    ],
    related: ["free-ai-chat-urdu", "ai-cv-maker"],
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
  },
];

export const pageBySlug = (slug: string) => SEO_PAGES.find((p) => p.slug === slug);
