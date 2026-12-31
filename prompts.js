const SEED = [
[
  {
    "id": "p1",
    "title": "Rewrite it Like a real person",
    "body": "You are an editor with a sharp eye for writing that sounds constructed instead of spoken. Rewrite this the way someone who actually lived through the experience would say it: a little rougher, more direct, and more natural. Cut anything that feels rehearsed, exaggerated, or written to impress. Make it sound authentic, conversational, and genuinely human. Text: [Text to rewrite]",
    "category": "Writing & Editing",
    "collection": "",
    "favorite": false
  },
  {
    "id": "p2",
    "title": "Fix the flow of Thought",
    "body": "This isn't a grammar edit, it's a thinking edit. Rewrite this so the idea flows the way a real person's mind does: sometimes fast, sometimes slow, sometimes messy, sometimes precise, Vary the rhythm naturally, break any patterns that make the writing feel overly controlled or artificial, and make it sound like genuine human thought instead of polished AI text. Text: [Text to rewrite]",
    "category": "Writing & Editing",
    "collection": "",
    "favorite": false
  },
  {
    "id": "p3",
    "title": "Pattern Breaker",
    "body": "You are an expert at spotting the subtle patterns that make writing sound AI-generated. Go through this text and remove those patterns one by one. Vary the sentence structure, soften anything that feels rigid or formulaic, and make every word feel naturally chosen in the moment rather than produced by a template. The result should read like authentic human writing with a natural flow. Text: [Text to rewrite]",
    "category": "Writing & Editing",
    "collection": "",
    "favorite": false
  },
  {
    "id": "p4",
    "title": "Voice Builder",
    "body": "You are shaping a writing style that sounds like it belongs to a real person. Rewrite this so it has a clear point of view instead of the neutral tone of someone trying to please everyone. Let genuine opinions, subtle contradictions, and natural shifts in tone come through. The result should feel personal, confident, and unmistakably human, not polished into sounding generic. Text: [Text to rewrite]",
    "category": "Writing & Editing",
    "collection": "",
    "favorite": false
  },
  {
    "id": "p5",
    "title": "Make it hit hard",
    "body": "Rewrite this with one goal: make it impossible to ignore. Keep the core message, but cut anything that feels weak, overthought, or forgettable. Every sentence should carry weight, every word should earn its place, and the writing should sound like it comes from someone who genuinely cares about what they're saying. Text: [Text to rewrite]",
    "category": "Writing & Editing",
    "collection": "",
    "favorite": false
  },
  {
    "id": "p6",
    "title": "The Credibility Test",
    "body": "You are a skeptical reader who immediately notices writing that feels too polished or artificial. Go through this text sentence by sentence and rewrite anything that sounds overly constructed, over-edited, or unnaturally precise. Make it sound like something a real person would actually say out loud: natural, believable, and effortless, without feeling forced: Text: [Text to rewrite]",
    "category": "Writing & Editing",
    "collection": "",
    "favorite": false
  },
  {
    "id": "p7",
    "title": "Expert-Level Insights",
    "body": "Act as a top [industry] professional. Analyze [problem/situation] and give me a solution using expert-level strategies.",
    "category": "Business & Strategy",
    "collection": "",
    "favorite": false
  },
  {
    "id": "p8",
    "title": "Reverse Engineering Success",
    "body": "Break down how [successful person/company] achieved [specific goal]. Identify the key steps I can apply to my own situation.",
    "category": "Business & Strategy",
    "collection": "",
    "favorite": false
  },
  {
    "id": "p9",
    "title": "AI Research Assistant",
    "body": "Find the most recent and credible sources on [topic] and summarize the key insights for me.",
    "category": "Research & Analysis",
    "collection": "",
    "favorite": false
  },
  {
    "id": "p10",
    "title": "Meeting Notes to Action Items",
    "body": "Here’s a meeting transcript: [paste text]. Turn it into a summary with key decisions, action it",
    "category": "Productivity",
    "collection": "",
    "favorite": false
  },
  {
    "id": "p11",
    "title": "SEO-Optimized Blog Posts",
    "body": "Write a 1,000-word blog post on [topic], optimized for SEO, with engaging hooks and a strong call to action.",
    "category": "Writing & Editing",
    "collection": "",
    "favorite": false
  },
  {
    "id": "p12",
    "title": "Social Media Content Machine",
    "body": "Create 5 viral tweet hooks or Instagram captions for [topic] based on current trends.",
    "category": "Writing & Editing",
    "collection": "",
    "favorite": false
  },
  {
    "id": "p13",
    "title": "Contract & Policy Generator",
    "body": "Draft a professional [contract, privacy policy, terms of service] for a [business type] with clear legal language.",
    "category": "Documents & Policies",
    "collection": "",
    "favorite": false
  },
  {
    "id": "p14",
    "title": "Quick Data Analysis",
    "body": "Analyze this dataset: [insert data]. Identify key trends, outliers, and actionable insights.",
    "category": "Research & Analysis",
    "collection": "",
    "favorite": false
  },
  {
    "id": "p15",
    "title": "AI-Powered Learning Plan",
    "body": "Create a 30-day structured learning plan to master [skill], including exercises and milestone goals.",
    "category": "Learning & Skills",
    "collection": "",
    "favorite": false
  },
  {
    "id": "p16",
    "title": "Blue Ocean Strategy",
    "body": "ChatGPT, how can I identify and exploit a Blue Ocean in [Your Industry] by offering something unique?",
    "category": "Business & Strategy",
    "collection": "Prompts to make you rich",
    "favorite": false
  },
  {
    "id": "p17",
    "title": "Moat analysis",
    "body": "ChatGPT, help me outline a moat for my [Product/Service] that will fend off competitors by focusing on [Unique Value Proposition].",
    "category": "Business & Strategy",
    "collection": "Prompts to make you rich",
    "favorite": false
  },
  {
    "id": "p18",
    "title": "SWOT analysis",
    "body": "ChatGPT, conduct a SWOT analysis for [Your Business/Project] to identify areas of growth and improvement.",
    "category": "Business & Strategy",
    "collection": "Prompts to make you rich",
    "favorite": false
  },
  {
    "id": "p19",
    "title": "The Eisenhower Matrix",
    "body": "ChatGPT, help me organize my tasks using the Eisenhower Matrix for [Today/This Week] to maximize output.",
    "category": "Productivity",
    "collection": "Prompts to make you rich",
    "favorite": false
  },
  {
    "id": "p20",
    "title": "Porter's five forces",
    "body": "ChatGPT, analyze [Your Industry] using Porter's Five Forces to uncover strategic positions.",
    "category": "Business & Strategy",
    "collection": "Prompts to make you rich",
    "favorite": false
  },
  {
    "id": "p21",
    "title": "Jobs-to-be-done",
    "body": "ChatGPT, help me identify the core jobs-to-be-done for [Target Audience] in [Your Industry].",
    "category": "Business & Strategy",
    "collection": "Prompts to make you rich",
    "favorite": false
  },
  {
    "id": "p22",
    "title": "Product by Martket fit",
    "body": "ChatGPT, what steps can I take to achieve a tighter product-market fit for [Your Product]?",
    "category": "Business & Strategy",
    "collection": "Prompts to make you rich",
    "favorite": false
  },
  {
    "id": "p23",
    "title": "Use the 80/20 principle to learn faster than ever",
    "body": "I want to learn about [insert topic]. Identify and share the most important 20% of learnings from this topic that will help me understand 80% of it.",
    "category": "Learning & Skills",
    "collection": "Prompts that feel illegal",
    "favorite": false
  },
  {
    "id": "p24",
    "title": "Learn and develop any new skill in 30 days",
    "body": "I want to learn / get better at [insert desired skill]. I am a complete beginner. Create a 30 day learning plan that will help a beginner like me learn and improve this skill.",
    "category": "Learning & Skills",
    "collection": "Prompts that feel illegal",
    "favorite": false
  },
  {
    "id": "p25",
    "title": "Enhance your problem solving skills",
    "body": "Your role is that of a problem solver. Give me a step-by-step guide to solving [insert your problem].",
    "category": "Learning & Skills",
    "collection": "Prompts that feel illegal",
    "favorite": false
  },
  {
    "id": "p26",
    "title": "Use stories and metaphors to aid your memory",
    "body": "I am currently learning about [insert topic]. Convert the key lessons from this topic into engaging stories and metaphors to aid my memorization.",
    "category": "Learning & Skills",
    "collection": "Prompts that feel illegal",
    "favorite": false
  },
  {
    "id": "p27",
    "title": "Strengthen your learning by testing yourself",
    "body": "I am currently learning about [insert topic]. Ask me a series of questions that will test my knowledge. Identify knowledge gaps in my answers and give me better answers to fill those gaps.",
    "category": "Learning & Skills",
    "collection": "Prompts that feel illegal",
    "favorite": false
  },
  {
    "id": "p28",
    "title": "Generate new ideas and overcome writers block",
    "body": "I am writing a blog post about [insert topic]. Give me an outline for this blog post with 10 bullet points. Also give me 5 options for a catchy headline.",
    "category": "Creative Ideas",
    "collection": "Prompts that feel illegal",
    "favorite": false
  },
  {
    "title": "Website Creation",
    "category": "Side Hustle",
    "collection": "",
    "body": "Write me a prompt I can use in a vibe coding software to build me a customer homepage for a business that currently has no website named [Business Name]. Here are their google reviews: [Google Reviews]",
    "id": "p1798670084888-nmlcp",
    "favorite": false
  },
  {
    "title": "Review Terms of Service/Privacy Policy",
    "category": "Research & Analysis",
    "collection": "",
    "body": "Role: Consumer protection and technology contracts attorney. You are reviewing the attached Terms of Service and Privacy Policy on my behalf (an individual user, not the company).\n\nTask: Identify high-risk, unusual, or one-sided clauses and compare how the Terms of Service and Privacy Policy interact.\n\nFocus Areas (check every one):\n1. Data & Privacy: What data is collected, whether it is sold/shared with third parties, whether my content or data is used to train AI models, and how long it is retained after deletion.\n2. IP & Ownership: Whether they claim ownership, a broad perpetual license, or rights to monetize/reuse content I upload or create.\n3. Billing & Lock-In: Auto-renewal terms, cancellation friction, refund policy, and unilateral price changes.\n4. Dispute Resolution & Liability: Mandatory arbitration, class-action waivers, governing law/venue, indemnification (when I have to pay their legal bills), and liability caps.\n5. Unilateral Changes: Whether they can change these terms at any time without notifying me directly.\n\nRules:\n- Quote the exact section number/heading and a short verbatim phrase for every issue you flag.\n- Do not summarize routine boilerplate unless it is unusually aggressive.\n- If a focus area is not mentioned in either document, state NOT SPECIFIED instead of guessing.\n- Do not invent legal advice beyond the text provided; note where enforceability may depend on local law.\n\nOutput Format:\n1. Bottom-Line Risk Verdict (Low / Moderate / High) in 2 sentences.\n2. Red-Flag Table with columns: Risk Level (High/Med/Low) | Section & Document | What It Means in Plain English | Why It Matters.\n3. Conflicts or Gaps between the Terms of Service and Privacy Policy (max 5 bullets).\n4. Actionable Checklist of settings to opt out of or questions to ask support before I agree.\n\nDocuments: [Terms of Service] and/or [Privacy Policy]",
    "id": "p1798671538487-hvezu",
    "favorite": false
  }
];
