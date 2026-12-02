# Praktika (Praktika.ai): AI-avatar language tutor, profile as of Dec 2026

Method note: researched 2 Dec 2026. WebFetch was blocked for openai.com, techcrunch.com, apps.apple.com and intercom.help in this session (the hosts are outside the session's allowed network), so all findings come from **search-result summaries of those pages**, not full-page reads. Exact quotes and numbers should be re-checked against the primary pages before anyone relies on them publicly. Most reviewer sources are affiliate or competitor blogs, and vendor case studies (OpenAI, ElevenLabs) are marketing. Labels used: **[Company claim]**, **[Vendor/partner claim]**, **[Independent]**, **[Weak source]**.

## Product: avatars, conversation, feedback, languages, tech

### Takeaway
Praktika is a phone app where you speak out loud with animated AI-avatar tutors. It has guided lessons on a goal/CEFR path and free talk. Feedback sits behind a button on each line you speak, so the conversation is not interrupted. The stack is OpenAI LLMs (GPT-3.5 era, then GPT-4.1/GPT-5.2) with a "Lesson Agent" and a memory layer, plus ElevenLabs text-to-speech for premium avatar voices. Arabic now appears in its language list, added in a later expansion, but I could not find which variety it teaches (MSA or a dialect) or how deep the content is.

### Cited Findings
- On 22 Jan 2026 OpenAI published a customer story, "Inside Praktika's conversational approach to language learning". **[Vendor/partner claim]** — [OpenAI](https://openai.com/index/praktika)
- Architecture **[Vendor/partner claim]**:
  - The main conversational agent, the "Lesson Agent", runs on GPT-5.2. It combines tutor personality, lesson context, learner goals and recent conversations. Some translated versions of the page mention GPT-4.1.
  - A memory layer pulls in relevant context only after the learner finishes speaking.
  - Early versions used rule-based NLP and early Davinci models, and conversations felt limited. GPT-3.5 was the "first major breakthrough". The CEO, Adam Turaev, says conversations then stopped feeling scripted.
  - Source: [OpenAI](https://openai.com/index/praktika); [OpenAI (de)](https://openai.com/de-DE/index/praktika/)
- OpenAI's page says Praktika "supports millions of learners across nine languages, with more on the way". **[Vendor/partner claim]** — [OpenAI](https://openai.com/index/praktika)
- ElevenLabs TTS powers each premium avatar's voice, which brings emotional expression and clarity, plus built-in code-switching and multilingual support. **[Vendor/partner claim]** — [ElevenLabs blog](https://elevenlabs.io/blog/praktika-scales-immersive-language-learning-with-elevenlabs-tts); [ElevenLabs customer page](https://elevenlabs.io/customers/praktika-ai)
- ElevenLabs reports, unverified **[Vendor/partner claim]** — [ElevenLabs](https://elevenlabs.io/blog/praktika-ai):
  - After the ElevenLabs integration, average session length rose 15%.
  - Viral social posts featuring the upgraded voices put Praktika in the global top 10 language apps.
- The avatars adapt lessons to the user and offer several accents (American, British, Asian, Indian). This is from TechCrunch's 2024 report. — [TechCrunch, 22 May 2024](https://techcrunch.com/2024/05/22/praktika-raises-35-5m-to-use-ai-avatars-to-make-learning-languages-feel-more-natural)
- Turaev called an "unhinged" avatar persona their biggest failed product experiment, because users disliked it. Avatars worked in ads but not in that product form. **[Company claim, interview]** — [RevenueCat Sub Club, 2026](https://www.revenuecat.com/blog/growth/adam-turaev-praktika-sub-club-podcast-2026)
- Feedback design **[Independent reviewers, mixed]**:
  - Feedback is attached to each spoken answer behind a button, not given as an interruption.
  - One reviewer found no end-of-lesson summary and no follow-up review exercises.
  - Grammar is corrected during conversation, with no structured grammar lessons and no browsable grammar topic list.
  - Source: [Languatalk](https://languatalk.com/blog/praktika-review/) (a competitor's site, Langua); [Lingtuitive](https://lingtuitive.com/blog/praktika-review)
- Reviewers disagree on speech recognition. One calls it "decent but can be too forgiving" on subtle grammar and word order. Another says it does a solid job on mispronounced sounds. **[Independent]** — [Languatalk](https://languatalk.com/blog/praktika-review/); [Makeheadway](https://makeheadway.com/blog/praktika-review/)
- In guided lessons the tutor keeps asking questions, so the learner doesn't have to choose a topic. If you drift off-topic, the AI pulls you back. **[Independent]** — [Makeheadway](https://makeheadway.com/blog/praktika-review/); [icanlearn](https://www.icanlearn.com/praktika/)
- Language list. Sources conflict on scope and timing:
  - A Praktika help-center article lists Spanish, German, French, Italian, Portuguese (EU/BR), Korean, Japanese, Russian, Arabic and Simplified Chinese.
  - Another help article omits Arabic.
  - An App Store/Play event announced "three new languages: Chinese, Arabic, Russian" and "new languages tutors ready to teach you any language".
  - The App Store language list (~15 including Arabic) may be the UI localisation list, not the list of courses.
  - Sources: [Help: which languages](https://intercom.help/praktika-ai/en/articles/13658552-which-languages-can-i-study-on-praktika); [Help: learning process](https://intercom.help/praktika-ai/en/articles/10707916-learning-process); [Play event](https://play.google.com/store/apps/eventdetails/4831813299154435691); [App Store](https://apps.apple.com/us/app/praktika-ai-language-tutor/id1624701477)
- Praktika began as English-only for non-English speakers. It grew "from one to nine languages" per ElevenLabs. — [ElevenLabs](https://elevenlabs.io/blog/praktika-scales-immersive-language-learning-with-elevenlabs-tts)
- Latency. A wiki says speech-to-text alone initially took over 1 s. **[Weak source]** — [Miraheze wiki](https://ai.miraheze.org/wiki/Praktika)

### Inferences
- The core loop is: the user speaks, ASR transcribes, the LLM (the Lesson Agent, with persona and memory) writes a reply, ElevenLabs TTS voices it, and the avatar animates. Each step adds latency and cost per minute. That is why the app needs a paid subscription and cannot easily be free.
- Arabic seems to be a recent add-on to an engine built for English and European languages. I found nothing on dialect choice, script teaching (alif-ba), diacritics, or root-based morphology. A purpose-built Arabic experience can probably beat it on depth even if it can't match it on conversational AI.
- The "unhinged persona" failure suggests users want a calm, consistent tutor, not a gimmick personality. That fits a calm, kind game world.

### Gaps
- I could not fetch the OpenAI page in full: no exact latency numbers, metrics or quotes.
- I couldn't confirm which Arabic variety is taught (MSA, Egyptian, Gulf, Levantine), how many Arabic lessons exist, or whether Arabic script is taught to beginners.
- I found no description of avatar art style. Search summaries mention "animated" and "generative AI avatars" but don't say 2D vs 3D or what engine is used.
- Which ASR provider is used is not stated publicly in what I found.

## Learning design: onboarding, placement, progression, review, gamification, beginners

### Takeaway
Onboarding is a long personalised questionnaire (10–20 min reported), with a placement step. The app then sets a goal- and CEFR-based learning path of short avatar lessons, plus free talk, streaks, badges and "friendship points". Review and spaced-repetition tools are thin or disputed. Reviewers broadly agree it fits A1+ / lower-intermediate learners better than absolute beginners.

### Cited Findings
- Onboarding length and placement **[Independent]**:
  - Reviewers report 10–20 minutes of onboarding questions before the first conversation. One calls it "the most thorough I've seen in any AI app".
  - There is a placement test. In a Korean context, a review describes letter-strength tracking via spaced repetition.
  - Source: [icanlearn](https://www.icanlearn.com/praktika/); [lingrow](https://lingrow.io/blog/praktika-review); [thinkinitalian](https://www.thinkinitalian.com/app-review/praktika)
- The learning path is built around goals and CEFR levels. Changing goals reportedly resets progress, and lesson titles are vague. Another reviewer says you can skip ahead or use free talk. **[Independent, conflicting]** — [Languatalk](https://languatalk.com/blog/praktika-review/); [Lingtuitive](https://lingtuitive.com/blog/praktika-review)
- Gamification includes friendship points, streaks and badges. **[Independent]** — [icanlearn](https://www.icanlearn.com/praktika/); [practiceme](https://practiceme.app/vs/praktika)
- Vocabulary review: sources conflict. One says yes, another says the app lacks vocab review tools. **[Independent]** — [lingrow](https://lingrow.io/blog/praktika-review); [Languatalk](https://languatalk.com/blog/praktika-review/)
- Beginners **[Independent]**:
  - Reviewers say Praktika is "best suited for learners with at least a basic foundation (A1 or higher)" and may not suit absolute beginners.
  - Beginner lessons do include scaffolding and guided questioning.
  - Source: [Oxford English Global](https://oxfordenglishglobal.com/blog/praktika-ai-review/); [3D Academy](https://3d-universal.com/en/blogs/praktika-ai-app-review.html); [Makeheadway](https://makeheadway.com/blog/praktika-review/)
- Trustpilot complaints about memory and pacing **[Independent, self-selected]** — [Trustpilot](https://www.trustpilot.com/review/praktika.ai?page=4):
  - The tutor "doesn't remember what you've been doing".
  - "No study path, so you don't really understand… whether you're making progress".
  - The tutor is "very talkative, and it was hard to get it to stop" (a beginner complaint).

### Inferences
- The app has no real path for someone who cannot speak yet. It assumes output from minute one. A game that starts with listening, gesture and object-pointing, and lets speech emerge later, serves true beginners better.
- The progress signal is weak: users can't see what they've learned. A world where learned words visibly unlock places, people and tasks gives progress meaning without XP or streaks.

### Gaps
- No official documentation on the SRS algorithm, placement test design, or how CEFR levels are assessed.

## Business: pricing, funding, users, growth, news

### Takeaway
Praktika is a fast-growing, London-registered subscription business. Funding was a $2.5M seed and a $35.5M Series A (May 2024, led by Blossom Capital). In 2026 interviews it claims to be profitable at roughly $50–55M ARR with about 500k paying subscribers and a team of 40+. Growth came mostly from creator (UGC) videos replicated across countries, not product-led virality. Pricing is roughly $100/yr or $10–15/mo, varies by region, and leads with a 7-day trial that auto-converts.

### Cited Findings
- Funding **[Independent press]**:
  - $35.5M Series A led by Blossom Capital, announced 22 May 2024.
  - It followed a previously unannounced $2.5M seed led by Creator Ventures and Blue Wire Capital.
  - FinSMes reported $32.5M, which conflicts with most sources.
  - Source: [TechCrunch](https://techcrunch.com/2024/05/22/praktika-raises-35-5m-to-use-ai-avatars-to-make-learning-languages-feel-more-natural); [Tech.eu](https://tech.eu/2024/05/22/language-app-pratika-raises-a-355m-series-a-round/); [FinSMes](https://finsmes.com/2024/05/praktika-raises-32-5m-in-series-a-funding.html)
- At the Series A: 1.2M monthly active users across 100 countries and almost $20M revenue over the prior 12 months. **[Company claim via press]** — [TechCrunch](https://techcrunch.com/2024/05/22/praktika-raises-35-5m-to-use-ai-avatars-to-make-learning-languages-feel-more-natural)
- 2026 figures. Interview figures are unaudited **[Company claim]**:
  - Turaev: "We are now at 50 million ARR, reaching almost half a million paying subscribers… a little bit more than 40 people", and profitable.
  - A Riding Unicorns episode cites $55M ARR and 30M+ learners.
  - ARR.club lists $55M as of 3 Nov 2026 (third-party estimate).
  - Source: [Sub Club](https://subclub.com/episode/how-praktika-built-a-profitable-50m-arr-ai-business-adam-turaev-praktika); [Riding Unicorns](https://podcasts.apple.com/gb/podcast/riding-unicorns-venture-capital-entrepreneurship-technology/id1530049453); [ARR.club](https://www.arr.club/praktika)
- GetLatka says $20M revenue in 2025 and "bootstrapped". This contradicts the funding record. **[Weak source]** — [GetLatka](https://getlatka.com/companies/praktika.ai)
- A wiki claims 3M active users (up sixfold year on year) and about $38M annualised revenue as of April 2026. **[Weak source]** — [Miraheze](https://ai.miraheze.org/wiki/Praktika)
- Growth engine **[Company claim]**:
  - One creator video (a coach correcting a learner mid-conversation) reportedly took ARR from about $1M to $12M in a month. The CEO disliked that video.
  - The video drew about 10M views each on Instagram, TikTok and YouTube.
  - The team then replicated the format with creators in other countries, on a "tiny budget" of paid boost.
  - Source: [RevenueCat](https://www.revenuecat.com/blog/growth/adam-turaev-praktika-sub-club-podcast-2026); [Consumer Startups](https://www.consumerstartups.com/p/praktika-ai)
- Praktika is in the Upscale 2026 UK scaleup cohort. — [Bounce Watch](https://bouncewatch.com/company/praktikaai)
- Pricing **[Mixed sources]**. Prices vary by country and over time:
  - App Store IAPs: 1 month $9.99, 3 months + trial $34.99, 1 year $99.99.
  - Adapty's paywall tracker saw $6.99–$139.99, including $119.99/yr and $49.99/3 months.
  - Praktika's blog puts it at about $14/mo or about $96/yr (about $8/mo).
  - Reviewers report a 7-day trial that auto-converts to a 3-month or annual plan.
  - The help center says weekly, monthly, 3-month and annual plans exist, plus a limited free version for English practice.
  - Source: [App Store](https://apps.apple.com/us/app/praktika-ai-language-tutor/id1624701477); [Adapty](https://adapty.io/paywall-library/praktika/); [Praktika blog](https://praktika.ai/blog/how-much-does-it-cost-to-learn-spanish-2026-3); [Languatalk](https://languatalk.com/blog/praktika-review/); [Help center](https://intercom.help/praktika-ai/en/articles/11684862-what-subscription-plans-does-praktika-offer-and-what-is-included-in-the-paid-plan)
- Store metrics (third-party trackers, mid-2026):
  - Google Play rating about 4.6–4.7 from about 1.1–1.27M reviews.
  - Public download bucket "10M+"; trackers estimate about 19M installs and about 670k in the last 30 days.
  - Source: [AppBrain](https://www.appbrain.com/app/praktika-ai-language-tutor/ai.praktika.android); [chrome-stats](https://chrome-stats.com/d/ai.praktika.android); [Play event](https://play.google.com/store/apps/eventdetails/4831813299154435691)
- B2B: the site also has "For business", "Scholarship" and "Affiliates" sections. — [praktika.ai blog nav](https://praktika.ai/blog/how-much-does-it-cost-to-learn-spanish-september-2026)

### Inferences
- The business is optimised for trial-to-paid conversion: long personalised onboarding, then a paywall and an auto-converting multi-month plan. That model produces the billing complaints below.
- Reported traction (about 500k payers out of tens of millions of installs) means most installers never pay. A free product competes for that very large non-paying group.

### Gaps
- No audited financials. ARR and user figures are founder statements or estimates.
- No 2025–2026 funding round confirmed. Post-Series A valuation unknown.
- No regional breakdown, beyond the 2024 TechCrunch claim of 100 countries and creator campaigns "in other countries".

## Evidence of efficacy

### Takeaway
The only Praktika-specific outcome data is the company's own August 2026 white paper. Its claim is "73% gain a full CEFR level in ~20 hours", from 125k learners. I found no independent or peer-reviewed study. The other strong data point, a 15% session-length increase, comes from a vendor (ElevenLabs) and measures engagement, not learning.

### Cited Findings
- Praktika's white paper "The 10x Efficiency Shift" (Aug 2026) **[Company claim]**:
  - It cites longitudinal, CEFR-aligned data from 125,000 learners.
  - It claims 73% gain a full CEFR level in about 20 hours of AI practice.
  - It calls "10×" a "deliberately conservative shorthand".
  - No independent methodology is described.
  - Source: [White paper PDF](https://cdn.networking.praktika.ai/common/website/downloads/praktika-whitepaper-the-10x-efficiency-shift.pdf); [Praktika blog](https://praktika.ai/blog/the-10x-efficiency-shift)
- ElevenLabs reports average session length up 15% after the TTS upgrade. **[Vendor/partner claim]** — [ElevenLabs](https://elevenlabs.io/blog/praktika-ai)
- Reviewers found no independent effectiveness study. **[Independent]** — [Makeheadway](https://makeheadway.com/blog/praktika-review/)
- For comparison only (not Praktika): Preply's Leanlab-run study found 1 in 3 learners progressed a full CEFR level over 12 weeks with 24+ lessons (n=67, single-group pre/post). This shows how far Praktika's 73%-in-20-hours claim sits from independently evaluated figures. — [Preply research](https://preply.com/en/learning-research/1-on-1-tutoring-study-2025)

### Inferences
- The 73% / 20-hour claim is far stronger than independent tutoring results, and it lacks visible controls. Treat it as marketing.
- A small free project can still be more honest: publish what is measured (for example, in-game comprehension checks) and what is not.

### Gaps
- White paper methodology (how CEFR was measured, attrition, selection) was not readable in this session.

## User sentiment

### Takeaway
Store ratings are high (about 4.6–4.7 on Play), and people praise the low-pressure speaking practice, natural voices and friendly avatars. Trustpilot is lower (about 3.5–3.7). The dominant complaints are billing: trial auto-charges, hard cancellation, charges after cancelling. Next come unreliable speech recognition, repetitive or generic conversations, poor memory of past lessons, a rigid or unclear path, a talkative tutor, and poor fit for absolute beginners. I found no substantive Reddit threads.

### Cited Findings
- Trustpilot scores of about 3.7 from 1,131 reviews and a TrustScore of 3.5 were reported at different dates. **[Independent, self-selected]** — [Trustpilot](https://www.trustpilot.com/review/praktika.ai?page=3); [Trustpilot via search](https://www.trustpilot.com/review/praktika.ai?page=8)
- Praise **[Independent]**:
  - "heaps of fun", more vocabulary, lots of conversation practice; "like practicing Spanish with a friend".
  - Real-time pronunciation correction; lessons that adapt to the user's level.
  - The avatar removes the social pressure of talking to a real person.
  - Source: [Trustpilot](https://www.trustpilot.com/review/praktika.ai?page=7); [Trustpilot](https://www.trustpilot.com/review/praktika.ai?page=5); [Makeheadway](https://makeheadway.com/blog/praktika-review/)
- Billing complaints **[Independent]**:
  - Charged after the free trial with no warning.
  - Subscription not visible in Google Play or Apple to cancel; cancellation link email never arrived.
  - Charged monthly despite cancelling three months earlier.
  - Support bot promised escalation "10 times over 4 weeks".
  - Praktika's replies point users to the stores.
  - Source: [Trustpilot](https://www.trustpilot.com/review/praktika.ai?page=7); [Trustpilot](https://uk.trustpilot.com/review/praktika.ai?page=8)
- Learning-quality complaints **[Independent]**:
  - Voice recognition "faulty"; "cannot actually hear me".
  - "In no way like a tutor… in no way personalised".
  - Repetitive conversations and generic feedback.
  - Source: [Trustpilot](https://www.trustpilot.com/review/praktika.ai?page=4); [Trustpilot](https://www.trustpilot.com/review/praktika.ai?page=7); [Languatalk](https://languatalk.com/blog/praktika-review/)
- Reddit: searches returned no relevant r/languagelearning threads. Sentiment there is unknown. — (no source found)

### Inferences
- High store ratings next to a lower Trustpilot score suggests in-app rating prompts at happy moments. Trustpilot gathers the billing-angry users.
- Being free and having no subscription removes the single largest complaint category entirely.

### Gaps
- No Reddit or YouTube review data retrieved.
- No App Store (iOS) rating or count confirmed. The page could not be fetched.

## Weaknesses a free, culturally grounded, game-like Arabic immersion game can exploit

### Takeaway
Praktika is a strong, well-funded speaking-practice app. It is still a subscription chat app with a tutor, not a world, and Arabic is a recent add-on. A free, offline-friendly, calm game can win on price, trust, beginner fit, depth of Arabic, sense of place and visible progress, even without a real-time AI conversation partner.

### Cited Findings (evidence behind each gap)
- **Cost and billing distrust.** About $100/yr behind an auto-converting trial, and the top complaint category is billing. — [App Store](https://apps.apple.com/us/app/praktika-ai-language-tutor/id1624701477); [Trustpilot](https://www.trustpilot.com/review/praktika.ai?page=7)
- **Beginner gap.** It is reviewed as best for A1+ learners, with a talkative tutor and output demanded from the start. — [Oxford English Global](https://oxfordenglishglobal.com/blog/praktika-ai-review/); [Trustpilot](https://www.trustpilot.com/review/praktika.ai?page=4)
- **Repetitive, generic, forgetful conversations; weak progress visibility; rigid path.** — [Languatalk](https://languatalk.com/blog/praktika-review/); [Trustpilot](https://www.trustpilot.com/review/praktika.ai?page=4)
- **Thin grammar and review.** No structured grammar, and vocab review is disputed. — [Languatalk](https://languatalk.com/blog/praktika-review/); [lingrow](https://lingrow.io/blog/praktika-review)
- **Arabic is a late addition to a nine-language engine.** No public sign of dialect strategy, script teaching or root morphology. — [Play event](https://play.google.com/store/apps/eventdetails/4831813299154435691); [ElevenLabs](https://elevenlabs.io/blog/praktika-scales-immersive-language-learning-with-elevenlabs-tts)
- **Persona and avatar risk.** Gimmicky personas failed. — [RevenueCat](https://www.revenuecat.com/blog/growth/adam-turaev-praktika-sub-club-podcast-2026)
- **ASR errors** are a recurring complaint. — [Trustpilot](https://www.trustpilot.com/review/praktika.ai?page=7)

### Inferences
- What to copy:
  - Feedback that doesn't interrupt (attached to each line, opened on demand).
  - Short sessions, and the tutor asking the questions so the learner never has to invent a topic.
  - Warm, clear voices. Voice quality measurably raised engagement there. For us, that means recorded human voices, and male voices only under our hard rules.
  - Calm, consistent characters.
- Where to outperform:
  1. Free, with no paywall, trial or subscription.
  2. A true-beginner on-ramp: listening, pointing and choosing first, Arabic script taught in context, and speaking optional or late.
  3. Place-based memory: characters and the city "remember" what you did because the game state does, not an LLM, which fixes the "doesn't remember" complaint deterministically.
  4. Visible progress through the world (doors, errands, neighbours) instead of streaks or XP.
  5. Arabic-native depth: roots, a consistent variety, culturally accurate everyday scenes.
  6. Respectful, faceless characters, which avoid the uncanny-avatar question entirely.
  7. Honest, published evaluation rather than marketing efficacy claims.
- Where we can't easily match Praktika: open-ended spoken conversation with real-time LLM replies and pronunciation scoring at $0 budget. A reasonable substitute is constrained dialogue choices, recorded audio, and optional on-device speech checks for set phrases.

### Gaps
- No hands-on test of Praktika's Arabic course. Its quality, variety and beginner script support are unverified, and a hands-on test is the most valuable follow-up.
