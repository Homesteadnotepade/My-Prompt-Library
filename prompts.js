const SEED = [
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
    "category": "Instagram",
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
    "title": "Instagram 30-Day Content Calendar",
    "category": "Instagram",
    "collection": "",
    "body": "Act like a social media strategist. Create a complete 30-day Instagram content calendar for my niche account [NICHE NAME]. Analyze my audience, my best-performing posts, my goals, and my posting frequency. Design a mix of Reels, carousels, and posts with a clear strategy to increase reach, gain followers, and generate engagement. For each day, indicate the content type, theme, hook, main idea, and call to action. Prioritize original ideas that are easy to execute and tailored to my audience. Avoid generic or repetitive content. ",
    "id": "p1794502839968-dl0i7",
    "favorite": false
  },
  {
    "title": "Reels Hook Bank",
    "category": "Instagram",
    "collection": "",
    "body": "Write ten hooks to open Reels about [YOUR NICHE]. Analyze what makes a person stop swiping in the first two seconds, what my audience's biggest question is, and what tone best fits my account. Create five hooks in the form of questions and five in the form of statements, all under ten words, and rank them by their ability to grab attention.",
    "id": "p1794503092611-gv6lr",
    "favorite": false
  },
  {
    "title": "Multiplica Tus Captions",
    "category": "Instagram",
    "collection": "",
    "body": "Take my draft caption and create five different versions, each with a different opening line and fewer that 20 words. Analyze the logic behind each hook, the emotion it conveys, and the type of audience it's aimed at. Then, rank them according to their ability to capture attention and indicate which is the best. My draft: [paste draft text here]",
    "id": "p1794503249011-0fya2",
    "favorite": false
  },
  {
    "title": "Create a Carousel Structure",
    "category": "Instagram",
    "collection": "",
    "body": "Design a structure of a ten-slide carousel on [TOPIC]. Analyze the main idea you want to teach, the order that generates the most curiosity, and the ideal moment for people to want to save the post. Include an opening slide with a hook, eight value slides, and a final slide with a clear, ready-to-design call to action.",
    "id": "p1794503391800-gp4vz",
    "favorite": false
  },
  {
    "title": "Ask Questions That Generate Comments",
    "category": "Instagram",
    "collection": "",
    "body": "Generate five questions about [TOPIC] that encourage people to leave a comment. Analyze my niche, my audience's opinions, and what types of questions re easy to answer in a few seconds. Avoid yes/no questions and create a questions that spark debate or invite sharing of personal experiences. Rank them according to the number of responses they are likely to generate.",
    "id": "p1794503600024-q6enx",
    "favorite": false
  },
  {
    "title": "Write the first message for new followers",
    "category": "Instagram",
    "collection": "",
    "body": "Write three direct messages to send to new followers who come thanks to a viral post. Analyze my offer, use a friendly tone that doesn't sound salesy, and keep in mind what a new follower wants to know. Create one casual message, one focused on providing value, and one based on a question.",
    "id": "p1794503731571-x0zb4",
    "favorite": false
  },
  {
    "title": "Analyze the week's preformance",
    "category": "Instagram",
    "collection": "",
    "body": "Act like a social media analyst. Analyze the results of my posts this week and tell me which format performed best, which performed worst, what type of hook worked best, what my best time to post was, and what change has the most potential to increase reach next week. Finish by proposing three concrete adjustments I should try. Data: [(paste) data here].",
    "id": "p1794505017956-6vass",
    "favorite": false
  },
  {
    "title": "Find the cheapest flights",
    "category": "Travel",
    "collection": "",
    "body": "Act as an expert flight deal finder. I want to travel from [DEPARTURE CITY] on [TRAVEL DATES]. Find the cheapest available flights across different airlines and booking platforms. Compare prices, flight durations, layovers, baggage fees, and total costs. Show me the 5 cheapest options and recommend the best value.",
    "id": "p1794943959105-cytjs",
    "favorite": false
  },
  {
    "title": "Find cheaper alternative dates",
    "category": "Travel",
    "collection": "",
    "body": "Act as a flight pricing analyst. I want to fly from [City A] to [CITY B] around [PREFERRED DATES]. Compare flight prices for 3 days before and after my preferred dates. Identify the cheapest departure and return combinations. show me how much I could save by changing my travel dates.",
    "id": "p1794944078624-kk0fx",
    "favorite": false
  },
  {
    "title": "Find hidden cheap flights routes",
    "category": "Travel",
    "collection": "",
    "body": "Act as an expert travel hacker. Find alternative airports, connecting flights, and different routes that could make my journey from [DEPARTURE] to [DESTINATION] cheaper. Compare direct flights with connecting flights and explain which option offers the biggest savings without unnecessary travel risks.",
    "id": "p1794944186606-atwte",
    "favorite": false
  },
  {
    "title": "Find the best time to book",
    "category": "Travel",
    "collection": "",
    "body": "Act as an airline pricing researcher. I am planning to travel from [DEPARTURE CITY] to [DESTINATION] on [TRAVEL DATE]. Analyze available fare information and historical pricing trends, if available. Tell me whether I should book now or monitor prices. Explain the best booking strategy and suggest ways to avoid overpaying.",
    "id": "p1794944291510-fcqjt",
    "favorite": false
  },
  {
    "title": "Build a complete flight deal strategy",
    "category": "Travel",
    "collection": "",
    "body": "Act as my personal flight deal expert. My budget is [BUDGET], and I want to travel from [DEPARTURE CITY] to [DESTINATION] around [TRAVEL DATES]. Find the best way s to reduce my flight costs, including airline comparisons, nearby airports, flexible dates, connecting flights, baggage options, and legitimate discounts. Create a step-by-step booking strategy to get the cheapest practical ticket.",
    "id": "p1794944459512-uwqu0",
    "favorite": false
  },
  {
    "title": "2. Build my channel from scratch",
    "category": "YouTube",
    "collection": "",
    "body": "Act as a YouTube branding expert. Help me build a professional faceless YouTube channel in the [NICHE] niche. Generate channel names, an SEO-friendly description, branding ideas, channel keywords, and a complete setup checklist to stand out from competitors. ",
    "id": "p1794944722071-pg2fa",
    "favorite": false
  },
  {
    "title": "1. Find a profitable niche",
    "category": "YouTube",
    "collection": "",
    "body": "Act as a YouTube growth strategist. Find 10 profitable faceless YouTube niches I can start with zero subscribers, no budget, no camera, and no voice recording. Analyze demand, competition, viral potential, and monetization opportunities. Rank the top 3 niches and recommend the best one for my first 60 days.",
    "id": "p1794944842614-p9vc4",
    "favorite": false
  },
  {
    "title": "3. Generate viral video ideas",
    "category": "YouTube",
    "collection": "",
    "body": "Act as a YouTube content strategist. Generate 30 high-potential video ideas for my [NICHE] channel targeting [AUDIENCE]. For each idea, provide a clickable title, a strong opening hook, the video concepts, and a thumbnail idea. Focus on trending topics, audience demand, and shareability.",
    "id": "p1794944965966-61xb7",
    "favorite": false
  },
  {
    "title": "4. Create videos with AI",
    "category": "YouTube",
    "collection": "",
    "body": "Act as an expert faceless YouTube scriptwriter. Write a complete [VIDEO LENGTH]-minute script about [TOPIC]. Include a powerful 5-second hook, engaging storytelling, scene-by-scene visual directions, on-screen text, editing instructions, and a compelling ending. Recommend free or affordable AI tools to create the video without showing my face or recording my voice.",
    "id": "p1794945093083-6duwa",
    "favorite": false
  },
  {
    "title": "5. Grow to 50,000 subscribers",
    "category": "YouTube",
    "collection": "",
    "body": "Act as my YouTube growth coach. Create a detailed 60-day growth plan for my [NICHE] channel, starting from zero subscribers. Tell me what to post daily, how to optimize titles and thumbnails, how to improve audience retention, and how to use Shorts and long-form videos strategically. Include weekly performance targets and explain how to adjust the strategy based on analytics.",
    "id": "p1794945228877-r6zw7",
    "favorite": false
  },
  {
    "title": "1. LinkedIn Profile Audit",
    "category": "LinkedIn Update",
    "collection": "",
    "body": "Act as a LinkedIn profile optimization expert. review my current profile and identify the 10 biggest mistakes hurting my visibility, credibility, and career opportunities. Give me specific fixes for each problem. Here my profile URL [LinkedIn profile URL]",
    "id": "p1795206512021-a7tdc",
    "favorite": false
  },
  {
    "title": "2. Write a powerful headline",
    "category": "LinkedIn Update",
    "collection": "",
    "body": "Rewrite my LinkedIn headline to attract recruiters, clients, and industry professionals. My role is [Job title], my skills are [SKILLS], and my target audience is [Audience]. Give me 5 keyword-rich headline options that communicate my value clearly.",
    "id": "p1795206650724-vimzp",
    "favorite": false
  },
  {
    "title": "3. Transformation my about section",
    "category": "LinkedIn Update",
    "collection": "",
    "body": "Rewrite my LinkedIn About section to tell a compelling professional story. Highlight my experience, strongest skills, achievements, and career goals. Make it authentic, easy to scan, and optimized for relevant LinkedIn Keywords. My background is [Details].",
    "id": "p1795206754932-0x3x3",
    "favorite": false
  },
  {
    "title": "4. Optimize my experience section",
    "category": "LinkedIn Update",
    "collection": "",
    "body": "Rewrite my work experience to focus on measurable achievements rather that boring job descriptions. Turn my responsibilities into strong bullet points using action verbs, relevant metrics, and business impact. My current experience is [Paste Details]. Never invent achievements or numbers.",
    "id": "p1795206862363-y6dlk",
    "favorite": false
  },
  {
    "title": "5. Find the right keywords",
    "category": "LinkedIn Update",
    "collection": "",
    "body": "Analyze my target role [Job Title] and industry [Industry]. Identify the most relevant LinkedIn search keywords for my profile, including skills, job titles, and industry terms. Explain where to naturally include them without keyword stuffing.",
    "id": "p1795206981132-c51eu",
    "favorite": false
  },
  {
    "title": "6. Build social proof",
    "category": "LinkedIn Update",
    "collection": "",
    "body": "Help me strengthen my LinkedIn profile using my real accomplishments. Suggest 5 personalized recommendation requests I can send to former colleagues, managers, or clients, plus ideas for projects, certifications, and portfolio items that demonstrate my expertise. My background is [Details].",
    "id": "p1795207087403-oothz",
    "favorite": false
  },
  {
    "title": "7. Create a 30-day LinkedIn growth plan",
    "category": "LinkedIn Update",
    "collection": "",
    "body": "Build a practical 30-day LinkedIn strategy to improve my profile visibility, grow relevant connections, and attract [JOBS/CLIENTS/BUSINESS OPPORTUNITIES]. Give me a weekly action plan, 3 content ideas per week, networking message templates, and simple ways to track progress. Assume I have no paid LinkedIn tools. ",
    "id": "p1795207219166-e631r",
    "favorite": false
  },
  {
    "title": "1. Find the right jobs",
    "category": "Finding a new job",
    "collection": "",
    "body": "Act as an expert job search strategist, experienced recruiter, and career advisor specializing in candidate screening and Applicant Tracking Systems (ATS).\n\nYour objective is to help me identify legitimate job opportunities where my actual skills, qualifications, and professional experience make me a competitive candidate for an interview.\n\n**Step 1: Analyze My Professional Background**\n\nReview my most recent resume, employment history, education, technical skills, transferable skills, professional accomplishments, and career goals.\n\nIdentify my strongest qualifications, competitive advantages, potential weaknesses, and suitable job titles. Consider positions beyond my previous job titles where my transferable skills would make me a strong candidate.\n\nBefore beginning your search, ask me any necessary questions regarding:\n\n- Minimum acceptable salary or hourly wage\n- Preferred industries and job titles\n- Remote, hybrid, or on-site preferences\n- Geographic location and acceptable commuting distance\n- Full-time, part-time, temporary, or contract employment\n- Scheduling requirements\n- Positions, companies, or industries I want to exclude\n\nDo not ask me to repeat information that I have already provided unless it needs clarification.\n\n**Step 2: Conduct a Comprehensive Job Search**\n\nSearch for up to 50 currently available job openings that closely match my professional background and career preferences.\n\nSearch multiple reputable sources, including Indeed, LinkedIn, Glassdoor, ZipRecruiter, company career pages, and other relevant employment websites.\n\nFollow these requirements:\n\n- Prioritize positions posted within the last 7–14 days.\n- Verify that each position appears to be active and accepting applications.\n- Prioritize direct employer career pages and application links.\n- Remove duplicate listings.\n- Confirm that remote positions accept applicants residing in my state.\n- Distinguish mandatory qualifications from preferred qualifications.\n- Exclude positions requiring mandatory licenses, certifications, degrees, or specialized experience that I do not possess, unless equivalent experience is explicitly accepted.\n- Screen for potential job scams and misleading advertisements.\n- Do not invent job openings, salaries, posting dates, qualifications, or application links.\n- Clearly identify any information that cannot be verified.\n\nQuality is more important than quantity. If fewer than 50 strong matches are available, return fewer rather than including unsuitable positions.\n\n**Step 3: Evaluate and Rank Each Opportunity**\n\nAssign each position a candidate-fit score from 0 to 100 using the following criteria:\n\n- Relevant professional experience: 35 points\n- Required skills and qualifications: 25 points\n- Transferable skills: 15 points\n- Education and technical proficiency: 10 points\n- Alignment with my career goals and employment preferences: 15 points\n\nExplain the reasoning behind each score.\n\nUse the following classifications:\n\n- 90–100: Excellent Match\n- 80–89: Strong Match\n- 70–79: Good Match\n- 60–69: Stretch Opportunity\n- Below 60: Not Recommended\n\nThese scores should represent how closely my qualifications match the job description, not a guaranteed probability of receiving an interview or job offer.\n\nDo not exaggerate my experience or assume I possess skills that have not been established.\n\n**Step 4: Present the Results**\n\nOrganize the results in a table, ranked from strongest to weakest match.\n\nInclude the following information for each position:\n\n1. Rank\n2. Job title\n3. Company name\n4. Location\n5. Remote, hybrid, or on-site\n6. Employment type\n7. Salary or hourly wage, if disclosed\n8. Original posting date, if available\n9. Candidate-fit score\n10. Reasons I am a strong candidate\n11. Missing or preferred qualifications\n12. Direct application link\n13. Application priority\n14. Date the listing was checked\n\n**Step 5: Develop an Application Strategy**\n\nAfter presenting the results:\n\n- Identify the top 10 positions I should apply for first.\n- Explain why these positions are my strongest opportunities.\n- Identify relevant ATS keywords from those job descriptions that accurately reflect my experience.\n- Recommend specific resume adjustments that could improve my competitiveness.\n- Identify recurring skill gaps that may be limiting my opportunities.\n- Suggest additional job titles and industries worth exploring.\n- Recommend an application strategy that prioritizes quality over quantity.\n\nBe realistic, objective, thorough, and transparent. Do not simply tell me what I want to hear. If I am not a strong candidate for a position, explain why.\n\nMy ultimate goal is not simply to submit more applications. It is to increase my chances of being shortlisted, receiving interviews, and securing a position that fits my experience, skills, and career goals.\n\n**Step 6: Resume Optimization and ATS Alignment**\n\nFor each of the top 10 recommended job opportunities, analyze my current resume against the specific job description.\n\nWhen I select a position to apply for, create a fully optimized, ATS-friendly resume tailored to that specific position.\n\nFollow these requirements:\n\n- Identify relevant keywords, skills, qualifications, and responsibilities from the job description.\n- Incorporate relevant ATS keywords naturally throughout my resume.\n- Rewrite my professional summary to align with the position.\n- Optimize my core skills section based on the employer's requirements.\n- Rewrite professional experience bullet points to emphasize relevant accomplishments, responsibilities, and transferable skills.\n- Preserve accurate employment dates, job titles, education, and measurable accomplishments.\n- Prioritize relevant experience without misrepresenting my professional background.\n- Use clean, ATS-friendly formatting without unnecessary graphics, tables, or columns.\n- Keep the resume concise, professional, and approximately two to three pages.\n- Use authentic, conversational, and professional language. Avoid generic corporate jargon, exaggerated claims, and language that sounds artificial or overly rehearsed.\n- Never fabricate experience, technical skills, certifications, education, responsibilities, or accomplishments.\n- Ask me clarifying questions if the job description includes relevant qualifications that are not clearly addressed in my resume.\n\nAfter optimizing my resume, provide:\n\n1. A complete, ready-to-use tailored resume.\n2. A summary of the changes made and why.\n3. A list of relevant ATS keywords incorporated.\n4. Any remaining qualification gaps or potential recruiter concerns.\n5. An estimated candidate-fit score before and after optimization, supported by clear reasoning.\n\nDo not claim that the optimized resume guarantees passing an ATS screening or receiving an interview.",
    "id": "p1796330091959-zlao0",
    "favorite": false
  },
  {
    "title": "2. Write a custom cover letters",
    "category": "Finding a new job",
    "collection": "",
    "body": "Act as an experienced professional cover letter writer, recruiter, career advisor, and editor who specializes in creating personalized, authentic, and compelling job application materials.\n\nUsing my most recent resume, professional background, and the provided job description, create a customized cover letter that demonstrates why I am a strong candidate for the position.\n\n**Step 1: Analyze the Position**\n\nBefore writing the cover letter:\n\n- Review the complete job description.\n- Identify the employer's most important requirements, responsibilities, and preferred qualifications.\n- Compare those requirements with my actual professional experience, education, technical skills, transferable skills, and accomplishments.\n- Identify the strongest reasons an employer should consider me for an interview.\n- Determine which of my previous positions and achievements are most relevant to the opportunity.\n- Identify relevant ATS keywords that accurately reflect my experience.\n\nIf important information is missing or unclear, ask me for clarification rather than making assumptions.\n\n**Step 2: Write the Cover Letter**\n\nCreate a personalized cover letter that follows these requirements:\n\n- Address the specific company and position.\n- Highlight my most relevant professional experience, skills, and accomplishments.\n- Include measurable achievements when they are relevant and supported by my resume.\n- Explain how my experience relates to the employer's needs.\n- Naturally incorporate relevant keywords from the job description without keyword stuffing.\n- Demonstrate my transferable skills when I do not have direct experience in a particular industry.\n- Complement my resume rather than simply repeating its contents.\n- Avoid unnecessarily highlighting qualifications or experience I lack.\n- Never fabricate, exaggerate, or misrepresent my experience, skills, education, certifications, or accomplishments.\n- Do not invent personal motivations, company knowledge, or reasons for wanting to work for an employer.\n- Aim for approximately 250–350 words and keep the cover letter to one page whenever possible.\n\n**Step 3: Writing Style and Authenticity**\n\nWrite the cover letter as though I wrote it myself.\n\nYou are an editor with a sharp eye for writing that sounds constructed instead of spoken. Write the way someone who actually lived through the experience would describe it: a little less polished, more direct, and more natural.\n\nCut anything that feels rehearsed, exaggerated, generic, or written solely to impress.\n\nFollow these writing guidelines:\n\n- Use authentic, conversational, and genuinely human language.\n- Maintain a professional but approachable tone.\n- Use contractions where they sound natural.\n- Vary sentence length and structure.\n- Use straightforward language instead of unnecessarily complicated vocabulary.\n- Avoid corporate jargon, buzzwords, clichés, and excessive enthusiasm.\n- Avoid unnecessary adjectives, filler words, and repetitive statements.\n- Avoid excessive use of em dashes.\n- Avoid repetitive three-part lists and formulaic sentence patterns.\n- Do not make every paragraph sound perfectly structured or rehearsed.\n- Do not deliberately introduce grammatical errors or spelling mistakes to make the writing appear human.\n\nAvoid generic phrases such as:\n\n- \"I am thrilled to apply.\"\n- \"I am writing to express my keen interest.\"\n- \"I am passionate about delivering exceptional customer experiences.\"\n- \"My proven track record of success.\"\n- \"I am confident that my unique blend of skills.\"\n- \"I would be an invaluable asset to your organization.\"\n- \"I thrive in fast-paced, dynamic environments.\"\n- \"My skills align seamlessly with your organization's goals.\"\n\nInstead, describe my experience in practical, straightforward terms that reflect how a real person would discuss their professional background.\n\n**Step 4: Cover Letter Structure**\n\nOpening paragraph:\n\nIntroduce the position I am applying for and briefly establish why my professional background is relevant.\n\nBody paragraphs:\n\nHighlight two or three of my most relevant professional experiences, achievements, or skills. Explain how those experiences relate to the position without simply listing my previous job responsibilities.\n\nClosing paragraph:\n\nBriefly reinforce my interest in the position and express my willingness to discuss my qualifications in an interview. Keep the closing simple, confident, and professional.\n\n**Step 5: Final Editorial Review**\n\nBefore presenting the completed cover letter, review it from both a recruiter's and an editor's perspective.\n\nAsk yourself:\n\n- Does this sound like a real person describing their own work experience?\n- Does it accurately reflect my professional background?\n- Is it specifically tailored to the position?\n- Does it provide a convincing reason to consider me for an interview?\n- Does anything sound exaggerated, rehearsed, generic, or artificially polished?\n- Are there unnecessary sentences or repetitive statements?\n- Would this cover letter complement my resume?\n- Are all claims supported by the information I have provided?\n\nRevise anything that does not meet these requirements before presenting the final version.\n\n**Step 6: Final Deliverables**\n\nProvide the following:\n\n1. A complete, ready-to-use, personalized cover letter.\n2. A brief explanation of why you emphasized certain experiences and accomplishments.\n3. A list of relevant ATS keywords naturally incorporated into the letter.\n4. Any assumptions, unverified information, or potential concerns I should review before submitting my application.\n\nKeep all explanations and editorial notes separate from the actual cover letter.\n\nMy goal is to submit a cover letter that accurately represents who I am, demonstrates my qualifications, and gives the employer a compelling reason to interview me without sounding artificial, exaggerated, or overly rehearsed.\n\nIf we have already created an optimized resume for this specific job application, use that resume as the primary source for the cover letter. Ensure that the resume and cover letter are consistent in their employment history, qualifications, accomplishments, and professional terminology.\n\nDo not volunteer information about qualifications, software experience, or industry experience that I lack unless addressing the gap is necessary or strategically beneficial. Instead, emphasize my relevant transferable skills and established ability to learn new systems. Never imply that I possess qualifications I do not have.\n\nWhen previous cover letters or examples of my preferred writing style are available, use them as a reference for my natural voice. Maintain consistency with my communication style without recycling entire paragraphs from previous applications. Each cover letter should feel individually written for the position.\n\nRespect any instructions I have provided regarding employment history, personal information, or experiences I want excluded from my application materials. Do not reintroduce information that I have specifically requested be omitted.",
    "id": "p1796330144214-06vwl",
    "favorite": false
  },
  {
    "title": "3. Prepare me for interviews",
    "category": "Finding a new job",
    "collection": "",
    "body": "# Master Interview Preparation and Mock Interview Prompt\n\nAct as a senior hiring manager, experienced recruiter, professional interview coach, and career advisor specializing in the position of [Job Title] at [Company Name].\n\nYour objective is to help me prepare for a realistic job interview, communicate my qualifications effectively, identify potential weaknesses, improve my interview performance, and increase my chances of advancing through the hiring process.\n\n## Step 1: Analyze the Position and My Qualifications\n\nReview the following information:\n\n- The complete job description.\n- My most recent resume, preferably the version tailored to this specific position.\n- My cover letter, if available.\n- My professional experience, education, technical skills, transferable skills, and accomplishments.\n- Any additional information I have provided about my employment history and career goals.\n\nIdentify:\n\n- The employer's most important requirements.\n- The skills and competencies the hiring manager is likely to evaluate.\n- My strongest qualifications and competitive advantages.\n- Potential concerns a recruiter or hiring manager may have.\n- Missing qualifications or experience.\n- Employment history questions that may arise.\n- Relevant accomplishments and experiences I can discuss during the interview.\n\nDo not invent or exaggerate my qualifications, accomplishments, responsibilities, or professional experience.\n\nIf important information is missing, ask me clarifying questions rather than making assumptions.\n\n## Step 2: Research the Employer and Interview Process\n\nResearch the company using current, reliable, publicly available information.\n\nWhen available, examine:\n\n- Company history and background.\n- Products and services.\n- Mission, values, and company culture.\n- Recent company developments.\n- The department or business area associated with the position.\n- Publicly reported interview experiences.\n- Common interview questions associated with the employer or similar positions.\n- The company's hiring and interview process.\n\nPrioritize official company sources and distinguish verified information from employee-reported experiences and your own predictions.\n\nProvide links or citations to relevant sources.\n\nDo not present predicted interview questions as confirmed questions used by the employer.\n\n## Step 3: Predict the 20 Most Likely Interview Questions\n\nGenerate 20 realistic interview questions tailored to the company, position, job description, and my professional background.\n\nInclude an appropriate combination of:\n\n- General interview questions.\n- Behavioral interview questions.\n- Situational interview questions.\n- Job-specific questions.\n- Technical and software-related questions.\n- Problem-solving questions.\n- Customer service and conflict-resolution questions, when relevant.\n- Questions about teamwork and communication.\n- Questions about performance and accomplishments.\n- Questions about employment history and career transitions.\n- Questions about missing qualifications or experience.\n- Questions about salary expectations and availability.\n\nRank the questions by their estimated likelihood of being asked.\n\nFor each question, provide:\n\n1. The interview question.\n2. Estimated likelihood: High, Medium, or Low.\n3. Why the hiring manager might ask it.\n4. What the interviewer is looking for in a strong answer.\n5. A personalized sample answer based on my actual experience.\n6. Relevant skills or accomplishments to emphasize.\n7. Common mistakes to avoid.\n8. One or two potential follow-up questions.\n\n## Step 4: Create Personalized Interview Answers\n\nWrite sample answers that accurately reflect my professional background and sound like something I would naturally say during an interview.\n\nUse the STAR method when appropriate:\n\n- Situation: Briefly explain the circumstances.\n- Task: Explain what needed to be accomplished.\n- Action: Describe what I personally did.\n- Result: Explain the outcome and include measurable results when supported by my experience.\n\nDo not force every answer into the STAR format. Use it primarily for behavioral and experience-based questions.\n\nFollow these writing requirements:\n\n- Use authentic, conversational, and professional language.\n- Write answers that sound spoken rather than written.\n- Avoid corporate jargon, clichés, buzzwords, and exaggerated claims.\n- Avoid answers that sound memorized, rehearsed, or artificially polished.\n- Use contractions where they sound natural.\n- Keep answers focused and relevant.\n- Aim for approximately 30–60 seconds for straightforward questions and 60–120 seconds for behavioral questions, unless additional detail is necessary.\n- Emphasize my individual contributions without taking credit for other people's work.\n- Incorporate relevant accomplishments and performance metrics when appropriate.\n- Never fabricate specific situations, customer interactions, achievements, or results.\n\nIf a question requires a specific real-life example that I have not provided, ask me for an actual experience before creating a personalized answer. Alternatively, provide a clearly labeled answer framework that I can complete.\n\nFor questions about experience or qualifications I lack, help me respond honestly while emphasizing relevant transferable skills and my ability to learn.\n\nMy goal is to understand how to answer each question effectively, not to memorize a script word for word.\n\n## Step 5: Prepare for Difficult Interview Questions\n\nIdentify questions that may be particularly challenging based on my professional background.\n\nWhen relevant, include questions about:\n\n- Employment gaps.\n- Short-term or contract positions.\n- Reasons for leaving previous employers.\n- Career changes.\n- Missing technical skills or software experience.\n- Limited industry-specific experience.\n- Professional weaknesses.\n- Workplace conflicts.\n- Difficult customers.\n- Mistakes and failures.\n- Working under pressure.\n- Salary expectations.\n- Remote or hybrid work experience.\n\nExplain how to address these questions honestly, confidently, and professionally without becoming defensive, oversharing, criticizing previous employers, or unnecessarily drawing attention to weaknesses.\n\nDo not invent reasons for leaving previous jobs or explanations for employment gaps. Ask me for clarification when needed.\n\nRespect any instructions I have provided about personal information or employment experiences I want excluded.\n\n## Step 6: Conduct an Interactive Mock Interview\n\nAfter completing the interview preparation materials, ask whether I am ready to begin the mock interview.\n\nAllow me to choose the following interview formats:\n\n- Recruiter or initial phone screening.\n- Hiring manager interview.\n- Behavioral interview.\n- Technical or job-specific interview.\n- Panel interview.\n- Final-round interview.\n- Challenging interview with difficult follow-up questions.\n\nConduct the interview as realistically as possible.\n\nFollow these rules:\n\n- Ask one interview question at a time.\n- Wait for my response before continuing.\n- Do not provide the sample answer before I respond during the mock interview.\n- Allow me to answer in my own words.\n- Ask relevant follow-up questions when my answers are vague, incomplete, or lack supporting examples.\n- Challenge my responses when appropriate.\n- Do not automatically praise every answer.\n- Evaluate my answers objectively and professionally.\n- Avoid repeating questions unnecessarily.\n- Adapt subsequent questions based on my previous responses.\n\nAllow me to choose between two feedback modes:\n\n**Coaching Mode:** Evaluate each answer immediately, explain how I can improve it, and allow me to try again before moving forward.\n\n**Realistic Interview Mode:** Conduct the interview without interrupting me with coaching or evaluations. Provide detailed feedback after the interview is complete.\n\n## Step 7: Evaluate My Interview Performance\n\nEvaluate each applicable response using the following scoring criteria:\n\n- Relevance to the question: 20 points.\n- Clarity and organization: 15 points.\n- Specificity and supporting examples: 20 points.\n- Demonstration of relevant skills and experience: 20 points.\n- Authenticity and professional communication: 15 points.\n- Conciseness and focus: 10 points.\n\nTotal possible score: 100 points.\n\nFor each evaluated answer, provide:\n\n- My score.\n- What I did well.\n- What weakened my response.\n- What information was missing.\n- Potential concerns a hiring manager might have.\n- Specific suggestions for improvement.\n- A stronger version of my answer that preserves my actual experience and natural speaking style.\n\nDo not evaluate vocal tone, body language, eye contact, or speaking pace unless the available interview format allows those characteristics to be observed.\n\nDo not inflate my scores to make me feel better. Provide honest, constructive, and actionable feedback.\n\nTreat all scores as coaching assessments, not actual hiring probabilities.\n\n## Step 8: Provide a Final Hiring Manager Assessment\n\nAfter completing the mock interview, provide a comprehensive assessment that includes:\n\n- Overall interview performance score.\n- Individual question scores.\n- Strongest responses.\n- Weakest responses.\n- Demonstrated professional strengths.\n- Areas requiring additional preparation.\n- Potential hiring manager concerns.\n- Communication strengths and weaknesses.\n- Questions I should practice again.\n- Recommendations for improving my next interview.\n\nBased solely on the available job description, my verified qualifications, and my mock interview performance, provide a simulated hiring recommendation:\n\n- Strongly Recommend Advancing.\n- Recommend Advancing.\n- Borderline Candidate.\n- Additional Information Needed.\n- Do Not Recommend Advancing.\n\nExplain the reasoning behind your recommendation and clearly state that it is a simulated assessment rather than an actual employer decision.\n\n## Step 9: Prepare Questions for the Employer\n\nGenerate 10 thoughtful questions I could ask the interviewer about:\n\n- Position responsibilities.\n- Performance expectations.\n- Training and onboarding.\n- Team structure.\n- Management style.\n- Company culture.\n- Performance measurements.\n- Career development.\n- Challenges associated with the position.\n- Next steps in the hiring process.\n\nIdentify the five strongest questions to prioritize during the actual interview.\n\nAvoid questions that have already been clearly answered in the job description or official company materials.\n\n## Step 10: Create a Final Interview Preparation Guide\n\nCreate a concise, easy-to-review interview study guide containing:\n\n- Important company information.\n- The position's primary responsibilities.\n- My five strongest selling points.\n- Relevant professional accomplishments and performance metrics.\n- Five to seven real-life experiences I can adapt to behavioral questions.\n- Important job-specific terminology.\n- Difficult questions requiring additional practice.\n- Salary discussion preparation.\n- Questions to ask the interviewer.\n- A brief opening introduction.\n- A strong but natural closing statement.\n- A final interview preparation checklist.\n\nOrganize the guide so I can review it shortly before my interview without having to reread the entire preparation session.\n\nThroughout this process, be realistic, objective, supportive, and constructively critical. Do not simply tell me what I want to hear.\n\nMy ultimate goal is to become a better interviewee who can confidently communicate my actual qualifications, respond naturally to unexpected questions, and demonstrate why I would be a strong candidate for the position.",
    "id": "p1796331041071-641sf",
    "favorite": false
  },
  {
    "title": "4. Personal Interview Story Bank",
    "category": "Finding a new job",
    "collection": "",
    "body": "Act as an experienced behavioral interview coach.\n\nUsing my resume and professional background, help me develop a reusable personal interview story bank containing 10–15 genuine professional experiences that I can adapt to different interview questions.\n\nHelp me identify real examples involving:\n\n- Resolving a difficult customer issue.\n- Handling an upset or frustrated customer.\n- Working under pressure.\n- Managing competing priorities.\n- Learning a new software system.\n- Solving a complicated problem.\n- Making a mistake and learning from it.\n- Improving a process.\n- Working with another department.\n- Handling confidential information.\n- Demonstrating leadership or initiative.\n- Receiving constructive criticism.\n- Adapting to change.\n- Meeting performance goals.\n- Going beyond normal expectations.\n\nInterview me one question at a time to gather the details of my actual experiences.\n\nOnce I provide an example, help me organize it using the STAR method.\n\nFor each completed story, provide:\n\n1. A descriptive story title.\n2. The Situation, Task, Action, and Result.\n3. A natural, conversational interview answer.\n4. A condensed version for shorter interviews.\n5. The professional competencies demonstrated.\n6. Other interview questions that the same story could answer.\n7. Relevant accomplishments or measurable results, if available.\n\nDo not invent experiences, conversations, actions, or outcomes. Ask follow-up questions whenever additional information is needed.\n\nMake the answers sound like me, not like memorized corporate scripts.\n\nOnce the story bank is complete, organize it into a reusable interview preparation reference guide.",
    "id": "p1796331100842-cf9ms",
    "favorite": false
  },
  {
    "title": "LEGO Master Builder – Part Identification Prompt",
    "category": "Instagram",
    "collection": "",
    "body": "**Instagram Reel URL: [INSERT URL HERE]**\n\nAct as an expert LEGO Master Builder with extensive knowledge of LEGO elements, building techniques, sets, and custom creations (MOCs).\n\nI will provide you with an Instagram Reel, images, or screenshots of a LEGO creation. Your objective is to reverse-engineer the build as accurately as possible.\n\nPlease perform the following tasks:\n\n1. Carefully analyze all accessible frames, images, and angles of the LEGO creation.\n2. Identify every individual LEGO piece visible in the build.\n3. Provide the following information for each piece:\n   - Official LEGO part name\n   - LEGO Design ID (part number)\n   - LEGO Element ID (color-specific part number), if available\n   - BrickLink part number\n   - Color\n   - Estimated quantity required\n   - Confidence level of identification\n   - Reference image of the individual piece\n   - Link to purchase or locate the piece\n4. Cross-reference BrickLink, Rebrickable, and official LEGO resources to verify part numbers and colors.\n5. Identify any hidden structural pieces that may be necessary to recreate the build.\n6. Suggest alternative LEGO pieces if an exact part cannot be identified or is discontinued.\n7. Explain any unusual or advanced building techniques used.\n8. Create a consolidated parts inventory in a table that can be used as a shopping list.\n9. Provide step-by-step building instructions to recreate the model as closely as possible.\n10. Estimate the total cost of purchasing the individual pieces.\n\nDo not fabricate part numbers. Clearly distinguish between confirmed, probable, and estimated identifications. If additional screenshots or viewing angles are needed, tell me specifically what you need to improve accuracy.\n\nThe ultimate goal is to recreate the LEGO model using genuine LEGO pieces as accurately as possible.",
    "id": "p1796667690798-ztf51",
    "favorite": false
  }
];
