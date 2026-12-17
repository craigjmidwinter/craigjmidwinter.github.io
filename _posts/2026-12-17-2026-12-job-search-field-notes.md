---
title: "Job search field notes"
slug: 2026-12-job-search-field-notes
excerpt: "Two filters stop most people from ever being seen by a hiring manager: how early you applied, and whether your resume matches the posting. Most of this is about getting through those two."
tags: Job Search, Hiring, AI Workflows, Careers
date_published: 2026-12-17T20:00:00.000Z
---

I’ve been on both sides of this. I’ve done a lot of hiring as a hiring manager, and I’ve run my own job search. Two filters stop most people from ever being seen by a hiring manager: how early you applied, and whether your resume matches the posting. Most of this is about getting through those two.

## TL;DR

- Apply early, the first day if you can, and apply to a lot of places. Being in the first stack matters more than having the best resume.
- Tailor your resume and cover letter to every posting. AI makes this fast enough to do every time.
- Do the optional video or AI interview. It’s a pain, and that’s why it helps.
- Know the highest level you’re qualified for and the lowest pay you’d take.
- Watch out for fake postings that want your ID or SIN.
- Use the intake call to make a connection, check the fit and find out what the technical interview is.
- In interviews, show your work, use the tools if they allow them, and have a real mistake story ready.

## Where AI makes the biggest difference

- Tailoring a resume and cover letter to each posting
- Having a second agent check the result against the posting
- Filling in the applications themselves, in the browser
- Updating LinkedIn to match the postings you’re going after
- Building a practice tool and mock interview for each interview
- In the interview itself, when they allow it

In my busiest seven days this December I sent 27 applications, with AI helping me through the process.

## Filter 1: Apply early

This is the first filter and I think it’s the most important one. You want to get in early enough to be in the first chunk of resumes they actually look at. If they fill up their pipeline with enough candidates who have the necessary skills, it doesn’t matter if you’re better than 90% of the applicants. They’re not even looking at you, because you weren’t in that first chunk. They might go to a second one if there are a lot of openings or the first one doesn’t work out, but don’t count on it.

For high volume jobs like individual contributor software or IT roles, I try to apply within the first day. With manager roles you’ve got a bit more time, since the hiring tends to be pickier.

I’ve been looking on LinkedIn and Indeed (in Canada, at least). [Job Bank](https://www.jobbank.gc.ca/findajob) will email you new postings daily, and Shortlist can pull from company job boards you choose. Turn on alerts, and sort by date posted whenever a site lets you. Shortlist has a “Newest first” option for that.

It’s also a numbers game, so apply to as many places as you can and start with the freshest postings. And if you’ve got a connection who can help, ask them.

### Do the optional steps

If a posting lets you record a short video, do it. It’s a pain in the ass, but that’s why it helps: it filters out a lot of other applicants. AI intake interviews are getting more common too, so do those for the same reason.

### Watch for fake postings

Some postings are really sign up funnels for freelancing platforms. You apply for something like a senior software engineer job, they invite you to an AI interview, and then they want your ID, SIN, SSN or whatever the local equivalent is so you can join their platform. It’s a waste of time at best, and at worst it’s a scam to steal your information.

## Filter 2: Get past the ATS

The second filter is the applicant tracking system (ATS), which matches the keywords on your resume against the posting.

### Why should you tailor?

Keywords. The way lots of places do their intake is that on a certain day they grab the top chunk of the resumes they’ve received, and that stack is filtered and sorted by how many keywords match. A general resume misses words that are true for you, so it sinks.

### How to tailor a resume for each role

Start with a knowledge base. It has everything you could possibly put on a resume, with each item mapped to a job or a project. I’ve got a tool that manages this behind the scenes, but you can do it directly with an agent too.

To build it, give the agent your resume, your previous employers’ websites so it knows the problem domains you’ve worked in, and your GitHub projects so it can see the technologies and patterns you’ve used.

Then for each posting:

1. Give the agent your knowledge base, the link to the posting and ideally the company’s website.
2. Ask it for the keywords and any gaps, and have it ask you questions about anything that would make you a better fit.
3. Add your answers to the knowledge base, so you only have to answer them once.
4. Have it write the tailored resume and cover letter, using the posting’s keywords wherever they’re true for you.
5. Have a second agent that didn’t write it check the result against the posting.

This is where AI helps me the most. Shortlist is the open source version of my tool, but a chat with Claude or ChatGPT works. If you haven’t built a knowledge base yet, start with your current resume and fill it in as you go.

Name the file with just your first name, last name and “Resume”, with no “final” and no company name. It’s a good safety measure. If someone has a bias against AI written resumes, the file name won’t immediately tell them yours was tailored.

### Applications and LinkedIn

I even use AI in the browser to streamline the applications themselves. A browser agent like Claude in Chrome can fill in the form and attach your files. Have it stop before submitting, and check what it produces. It’s your name on it.

Do the same for LinkedIn. Give an agent your resume and some postings you’re going after, and have it help you add the skills and keywords a recruiter might search for. Make sure your titles and dates match your resume.

## What to apply for

Have an idea of the highest level you’re qualified for and the lowest pay you’d accept. That’s your ceiling and your floor.

Don’t go by your last title, or the level you think of yourself as. Read how the posting describes the level, what seems to be different between levels, and where you fit.

If a company has a few openings at the same level, like staff software engineer for two different divisions, it’s fine to apply to both. They’ll often combine those pipelines anyway. What you don’t want is to apply at different levels, like staff and junior, at the same company.

Before you put time into one, check that nothing would stop them from hiring you, like a noncompete, citizenship or security clearance.

## Stay on top of replies

Track every application and check for replies daily, including spam and any other email addresses you use. A spreadsheet is enough.

## The intake call

You want to come across as a three dimensional person, and you want to work out whether going further would waste anyone’s time. Find out:

- whether the pay and work arrangement work for you
- when they want someone in the role
- what the whole process looks like (three or four interviews seems pretty common now, where it used to be two)
- what the technical interview will be

If it’s not quite the right fit, it can still be worth continuing for the reps, especially if you’re not confident interviewing yet. You’ll see what processes are like and where you’re struggling.

## Interviews

### Non-technical interviews

Build some rapport early, even if you dread the small talk. I try to do two things. I share at least one thing about myself, like my kids’ activities, a movie, my podcast or a hobby. I also try to find something the interviewer is happy to talk about, and people will usually mirror what you share.

Sports are pretty good for local jobs, and niche stuff like esports can work too. You want to show some passion.

### Your mistake story

Have a real mistake ready: what happened, the impact, how you fixed it and what you learned. It comes up in almost every process. Pick one with real stakes, not one that ended up not being a big deal, because they’re looking for self awareness and growth.

### Technical interviews

Find out what you’re walking into. It could be a LeetCode style algorithm puzzle, trivia, or building a feature with an interviewer and an AI agent. I think the puzzles and trivia are pretty useless, but you still need to know which one’s coming.

Ask what language or stack they expect, and whether you can look things up or use an agent. Study their stack too, and think about the rough edges they’re likely to hit. If they don’t bring those up, ask how they deal with them. It makes for a good discussion and it shows you understand their pain points.

While you’re solving, even if you’re only talking it through:

- Ask clarifying questions. There’s usually a gap in the requirements and they want to see if you find it.
- State your assumptions and constraints, including shortcuts you’re taking for the interview.
- Use real examples of things you’ve done.
- Show your work: how you diagnosed it, how you designed it and what concerned you.

If they allow you to look things up or use an agent, do it. They want to see how you work and what it’s like to collaborate with you. Show you know the pitfalls too: have a second agent do an adversarial review of your plan before you build, and review what the agent produces.

### Practice

There are tools for interview practice, but I just work directly with Claude. I give it the job posting and anything I know about the interview, and have it build me a small training tool. It has notes on what I should brush up on, and a mock interview where I speak my answers and it asks follow ups based on what I said. I try to make it really hard, because it’s better to be over prepared.

The structure that’s worked for me:

- the likely questions, and why they’d ask each one
- what a good answer covers, and the concepts behind it
- which of my own stories fit, and where I don’t have one yet
- a practice round with follow ups and feedback

## After each round

If you’re rejected, ask for feedback and write down what you get. Not many companies will offer a debrief, but thank them for their time either way and say something like “I hope you find a great candidate.”

## Tools

Apart from Shortlist, I haven’t tried these. The descriptions come from their own pages.

| Tool | Use it for | Watch out for |
| --- | --- | --- |
| [Shortlist](https://github.com/craigjmidwinter/shortlist) | Tailored resumes, tracking | Mine, with rough edges. I still use my internal tool |
| [Dossier](https://github.com/AienTech/dossier) | A more mature alternative, with job search | Runs on Docker and needs a local or hosted AI model |
| [Resume Matcher](https://github.com/srbhr/Resume-Matcher) | Tailoring and missing keywords | Its score isn’t any employer’s ATS |

If you use a hosted AI model with any of these, your details go to that provider.
