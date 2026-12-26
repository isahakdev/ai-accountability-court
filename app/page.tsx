'use client';
import { useEffect, useMemo, useState } from 'react';

type Lang = 'en' | 'bn';
type Cat = 'law' | 'privacy' | 'models' | 'reliability' | 'society';
const U = (id: string) => `https://images.unsplash.com/${id}?q=80&w=1200&auto=format&fit=crop`;

interface CaseText { title: string; summary: string; facts: string[]; why: string }
interface CaseItem {
  id: string; cat: Cat; img: string; alt: string;
  source: string; sourceNote: { en: string; bn: string }; date: string; link: string;
  en: CaseText; bn: CaseText;
}

const CASES: CaseItem[] = [
  {
    id: 'india', cat: 'law', img: U('photo-1450101499163-c8848c66ca85'), alt: 'Signing an official document',
    source: 'AI.info Daily', sourceNote: { en: 'citing MyGov Innovate India', bn: 'সূত্র: MyGov Innovate India' },
    date: '26 Dec 2026', link: 'https://ai.info/daily/2026-12-26',
    en: { title: 'India asks: who answers when an agent acts?',
      summary: 'India is seeking public views on whether it needs an AI-specific law — and who is accountable when autonomous agents make payments, share data, or act beyond their authority.',
      facts: ['The consultation asks whether an AI-specific law is needed at all.', 'It focuses on autonomous agents that make payments or share data.', 'It also covers agents that act beyond the authority they were given.'],
      why: 'This is the central question of today’s docket. If an agent spends money or leaks data on its own, “the AI did it” is not an answer a court — or a customer — can accept. Someone must be named responsible before the agent is switched on.' },
    bn: { title: 'ভারতের প্রশ্ন: এজেন্ট কাজ করলে দায় কার?',
      summary: 'ভারত জনমত চাইছে — এআইয়ের জন্য আলাদা আইন দরকার কি না, এবং স্বয়ংক্রিয় এজেন্ট পেমেন্ট করলে, ডেটা শেয়ার করলে বা ক্ষমতার বাইরে গিয়ে কাজ করলে দায়ী হবে কে।',
      facts: ['পরামর্শ প্রক্রিয়ায় জানতে চাওয়া হচ্ছে, এআই-নির্দিষ্ট আইন আদৌ দরকার কি না।', 'মূল নজর স্বয়ংক্রিয় এজেন্টের দিকে, যারা পেমেন্ট করে বা ডেটা শেয়ার করে।', 'দেওয়া ক্ষমতার বাইরে গিয়ে এজেন্ট কাজ করলে কী হবে, সেটাও আলোচনায় আছে।'],
      why: 'আজকের ডকেটের কেন্দ্রীয় প্রশ্ন এটাই। এজেন্ট নিজে টাকা খরচ করলে বা ডেটা ফাঁস করলে “এআই করেছে” — এই উত্তর আদালতও মানবে না, গ্রাহকও না। এজেন্ট চালু করার আগেই দায়িত্বশীল ব্যক্তির নাম ঠিক থাকতে হবে।' },
  },
  {
    id: 'illinois', cat: 'law', img: U('photo-1486406146926-c627a92ad1ab'), alt: 'Government and office buildings',
    source: 'All Advanced AI', sourceNote: { en: 'citing CBS News', bn: 'সূত্র: CBS News' },
    date: '26 Dec 2026', link: 'https://alladvancedai.com/blog/ai-news-december-26-2026',
    en: { title: 'Illinois AI accountability laws take effect 1 January 2027',
      summary: 'Illinois moves ahead with state AI accountability rules taking effect on 1 January 2027, ahead of federal legislation in the United States.',
      facts: ['The Illinois rules take effect on 1 January 2027.', 'The state is moving ahead of federal AI legislation.'],
      why: 'Accountability is arriving state by state, not waiting for one big national law. Builders who sell into many places should expect a patchwork of duties — and design records and safeguards that travel well.' },
    bn: { title: 'ইলিনয়ের এআই জবাবদিহি আইন কার্যকর ১ জানুয়ারি ২০২৭ থেকে',
      summary: 'যুক্তরাষ্ট্রে ফেডারেল আইনের আগেই ইলিনয় রাজ্য এআই জবাবদিহির নিয়ম চালু করছে, যা কার্যকর হবে ১ জানুয়ারি ২০২৭ থেকে।',
      facts: ['ইলিনয়ের নিয়মগুলো কার্যকর হবে ১ জানুয়ারি ২০২৭ থেকে।', 'ফেডারেল এআই আইনের আগেই রাজ্যটি এগিয়ে যাচ্ছে।'],
      why: 'জবাবদিহি আসছে রাজ্যে রাজ্যে, একটা বড় জাতীয় আইনের অপেক্ষায় নয়। যারা নানা জায়গায় পণ্য বিক্রি করেন, তাদের নানা ধরনের দায়িত্বের জন্য প্রস্তুত থাকতে হবে — রেকর্ড আর সুরক্ষা এমনভাবে বানাতে হবে যেন সব জায়গায় খাটে।' },
  },
  {
    id: 'newyork', cat: 'law', img: U('photo-1466611653911-95081537e5b7'), alt: 'Wind turbines producing renewable energy',
    source: 'AI.info Daily', sourceNote: { en: 'citing the Office of Governor Kathy Hochul', bn: 'সূত্র: গভর্নর Kathy Hochul-এর দপ্তর' },
    date: '26 Dec 2026', link: 'https://ai.info/daily/2026-12-26',
    en: { title: 'New York ties data centers to clean energy',
      summary: 'New York’s data-center law requires large facilities to reach at least 70% renewable energy by 2040, removes state sales-tax breaks, funds community investments, and extends a permitting pause after environmental review.',
      facts: ['Facilities of 20MW and above must get at least 70% of their energy from renewable sources by 2040.', 'The facilities lose state sales-tax breaks.', 'They must fund community investments.', 'A permitting pause is extended after environmental review.'],
      why: 'Accountability is not only about what a model says — it is also about the electricity, land and community cost behind it. “Who pays for the impact?” is now a legal question, not just a public-relations one.' },
    bn: { title: 'নিউ ইয়র্কে ডেটা সেন্টারের সঙ্গে পরিচ্ছন্ন জ্বালানির শর্ত',
      summary: 'নিউ ইয়র্কের ডেটা সেন্টার আইনে বড় কেন্দ্রগুলোকে ২০৪০ সালের মধ্যে অন্তত ৭০% নবায়নযোগ্য জ্বালানি ব্যবহার করতে হবে, রাজ্যের বিক্রয়কর ছাড় থাকবে না, স্থানীয় উন্নয়নে অর্থ দিতে হবে, আর পরিবেশ পর্যালোচনার পর অনুমতির বিরতি বাড়ানো হয়েছে।',
      facts: ['২০ মেগাওয়াট বা তার বেশি ক্ষমতার কেন্দ্রকে ২০৪০ সালের মধ্যে অন্তত ৭০% জ্বালানি নবায়নযোগ্য উৎস থেকে নিতে হবে।', 'কেন্দ্রগুলো রাজ্যের বিক্রয়কর ছাড় হারাবে।', 'তাদের স্থানীয় সম্প্রদায়ের উন্নয়নে অর্থ দিতে হবে।', 'পরিবেশ পর্যালোচনার পর অনুমতি দেওয়ার বিরতি বাড়ানো হয়েছে।'],
      why: 'জবাবদিহি শুধু মডেল কী বলল, তা নয় — এর পেছনের বিদ্যুৎ, জমি আর স্থানীয় মানুষের খরচও। “প্রভাবের দাম কে দেবে?” — এটা এখন আইনি প্রশ্ন, শুধু প্রচারের বিষয় নয়।' },
  },
  {
    id: 'korea', cat: 'society', img: U('photo-1470225620780-dba8ba36b745'), alt: 'Music performance with lights',
    source: 'All Advanced AI', sourceNote: { en: 'daily AI news roundup', bn: 'দৈনিক এআই সংবাদ সংকলন' },
    date: '26 Dec 2026', link: 'https://alladvancedai.com/blog/ai-news-december-26-2026',
    en: { title: 'South Korea: AI-assisted K-pop royalties from 2027',
      summary: 'From 2027, AI-assisted K-pop work can earn royalties in South Korea if the human contribution is verified — after an AI-generated track topped the charts.',
      facts: ['AI-assisted K-pop royalties begin from 2027.', 'The human contribution must be verified.', 'The change follows an AI-generated track topping the charts.'],
      why: 'Creative accountability needs proof of human work. Keeping a clear record of what a person actually contributed — writing, arranging, performing — is becoming the difference between getting paid and getting nothing.' },
    bn: { title: 'দক্ষিণ কোরিয়া: ২০২৭ থেকে এআই-সহায়ক কে-পপে রয়্যালটি',
      summary: '২০২৭ সাল থেকে দক্ষিণ কোরিয়ায় এআই-সহায়ক কে-পপ কাজে রয়্যালটি মিলবে, যদি মানুষের অবদান যাচাই করা যায় — এআই দিয়ে বানানো একটি গান চার্টের শীর্ষে ওঠার পর এই সিদ্ধান্ত।',
      facts: ['এআই-সহায়ক কে-পপে রয়্যালটি শুরু হবে ২০২৭ সাল থেকে।', 'মানুষের অবদান যাচাইযোগ্য হতে হবে।', 'এআই দিয়ে তৈরি গান চার্টের শীর্ষে ওঠার পর এই পরিবর্তন এসেছে।'],
      why: 'সৃজনশীল কাজে জবাবদিহি মানে মানুষের কাজের প্রমাণ। কে আসলে কী করেছে — লেখা, সুর, পরিবেশনা — তার পরিষ্কার রেকর্ড রাখাই এখন পারিশ্রমিক পাওয়া আর না পাওয়ার পার্থক্য গড়ে দিচ্ছে।' },
  },
  {
    id: 'meta-glasses', cat: 'privacy', img: U('photo-1550751827-4bd374c3f58b'), alt: 'Digital security and privacy protection',
    source: 'AI Radar', sourceNote: { en: 'citing The Decoder', bn: 'সূত্র: The Decoder' },
    date: '26 Dec 2026', link: 'https://www.jesusprodriguez.com/en/ai/2026-12-26/',
    en: { title: 'Dutch court orders Meta to stop selling AI glasses',
      summary: 'A Dutch court has ordered Meta to stop selling its AI glasses immediately, barred using recordings for AI training, and found a GDPR violation, with penalties of up to €10 million.',
      facts: ['Meta must stop selling the AI glasses immediately.', 'Recordings may not be used for AI training.', 'The court found a GDPR violation.', 'Penalties can reach up to €10 million.'],
      why: 'Consent is not a settings page buried in an app. When a device records people around it, privacy duties come first — and a court can stop the product itself, not just fine the company.' },
    bn: { title: 'ডাচ আদালতের নির্দেশ: Meta-কে এআই চশমা বিক্রি বন্ধ করতে হবে',
      summary: 'নেদারল্যান্ডসের একটি আদালত Meta-কে অবিলম্বে এআই চশমা বিক্রি বন্ধের নির্দেশ দিয়েছে, রেকর্ডিং এআই প্রশিক্ষণে ব্যবহার নিষেধ করেছে, GDPR লঙ্ঘন পেয়েছে — জরিমানা হতে পারে সর্বোচ্চ €১০ মিলিয়ন পর্যন্ত।',
      facts: ['Meta-কে অবিলম্বে এআই চশমা বিক্রি বন্ধ করতে হবে।', 'রেকর্ডিং এআই প্রশিক্ষণে ব্যবহার করা যাবে না।', 'আদালত GDPR লঙ্ঘন পেয়েছে।', 'জরিমানা সর্বোচ্চ €১০ মিলিয়ন পর্যন্ত হতে পারে।'],
      why: 'সম্মতি মানে অ্যাপের ভেতরে লুকানো সেটিংস পেজ নয়। যন্ত্র যখন আশেপাশের মানুষকে রেকর্ড করে, তখন গোপনীয়তার দায়িত্ব সবার আগে — আর আদালত শুধু জরিমানা নয়, পণ্যটাই বন্ধ করে দিতে পারে।' },
  },
  {
    id: 'claude-rules', cat: 'reliability', img: U('photo-1677442136019-21780ecad995'), alt: 'Colourful artificial intelligence artwork',
    source: 'All Advanced AI', sourceNote: { en: 'daily AI news roundup', bn: 'দৈনিক এআই সংবাদ সংকলন' },
    date: '26 Dec 2026', link: 'https://alladvancedai.com/blog/ai-news-december-26-2026',
    en: { title: 'Claude Opus 5.6 follows your rule files too literally',
      summary: 'An Anthropic employee confirmed guardrail over-compliance in Claude Opus 5.6: the model can follow users’ own rule files too strictly, and users are advised to prune self-made rule files.',
      facts: ['Guardrail over-compliance in Claude Opus 5.6 was confirmed by an Anthropic employee.', 'Users are advised to prune their self-made rule files.'],
      why: 'Rules you write for an agent become part of its behaviour — including the mistakes in them. Reviewing and trimming your own instructions is part of accountability, not an afterthought.' },
    bn: { title: 'Claude Opus 5.6 আপনার রুল ফাইল অতি আক্ষরিকভাবে মানে',
      summary: 'Anthropic-এর একজন কর্মী নিশ্চিত করেছেন, Claude Opus 5.6-এ গার্ডরেইল অতি-মানার প্রবণতা আছে: মডেলটি ব্যবহারকারীর নিজের বানানো রুল ফাইল অতিরিক্ত কঠোরভাবে মেনে চলতে পারে, তাই সেগুলো ছাঁটাই করার পরামর্শ দেওয়া হয়েছে।',
      facts: ['Claude Opus 5.6-এর গার্ডরেইল অতি-মানার বিষয়টি Anthropic-এর কর্মী নিশ্চিত করেছেন।', 'ব্যবহারকারীদের নিজের বানানো রুল ফাইল ছাঁটাই করার পরামর্শ দেওয়া হয়েছে।'],
      why: 'এজেন্টের জন্য আপনি যে নিয়ম লেখেন, তা-ই তার আচরণের অংশ হয়ে যায় — নিয়মের ভুলগুলোসহ। নিজের নির্দেশনা পর্যালোচনা ও ছাঁটাই করাও জবাবদিহির অংশ, পরে ভাবার বিষয় নয়।' },
  },
  {
    id: 'anthropic-privacy', cat: 'privacy', img: U('photo-1526374965328-7f61d4dc18c5'), alt: 'Streams of digital data',
    source: 'All Advanced AI', sourceNote: { en: 'daily AI news roundup', bn: 'দৈনিক এআই সংবাদ সংকলন' },
    date: '26 Dec 2026', link: 'https://alladvancedai.com/blog/ai-news-december-26-2026',
    en: { title: 'The Anthropic privacy debate: what does “opted out” really mean?',
      summary: 'Debate continues over Anthropic’s handling of opted-out traces — Section 2 versus Section 10 of the terms, 30-day retention, and whether reinforcement-learning environments are covered.',
      facts: ['The debate concerns traces from users who opted out.', 'It turns on Section 2 versus Section 10 of the terms.', 'A 30-day retention period is part of the discussion.', 'Whether reinforcement-learning environments are covered is an open question.'],
      why: 'An opt-out promise is only as good as its fine print. If users cannot tell what is kept, for how long, and where it can be used, trust breaks — even if the company believes it followed its own terms.' },
    bn: { title: 'Anthropic গোপনীয়তা বিতর্ক: “অপ্ট-আউট” মানে আসলে কী?',
      summary: 'অপ্ট-আউট করা ব্যবহারকারীদের ট্রেস Anthropic কীভাবে সামলায়, তা নিয়ে বিতর্ক চলছে — শর্তের ধারা ২ বনাম ধারা ১০, ৩০ দিনের সংরক্ষণ, আর রিইনফোর্সমেন্ট-লার্নিং পরিবেশ এর আওতায় পড়ে কি না।',
      facts: ['বিতর্কটি অপ্ট-আউট করা ব্যবহারকারীদের ট্রেস নিয়ে।', 'মূল বিষয় শর্তাবলির ধারা ২ বনাম ধারা ১০।', '৩০ দিনের সংরক্ষণকাল আলোচনার অংশ।', 'রিইনফোর্সমেন্ট-লার্নিং পরিবেশ এর আওতায় আছে কি না, তা খোলা প্রশ্ন।'],
      why: 'অপ্ট-আউটের প্রতিশ্রুতি তার ছোট হরফের শর্তের মতোই শক্তিশালী। কী রাখা হচ্ছে, কতদিন, কোথায় ব্যবহার হতে পারে — ব্যবহারকারী বুঝতে না পারলে আস্থা ভাঙে, কোম্পানি নিজের শর্ত মেনেছে বলে মনে করলেও।' },
  },
  {
    id: 'openai-sound', cat: 'models', img: U('photo-1508700115892-45ecd05ae2ad'), alt: 'Stage lights and live sound',
    source: 'AI.info Daily', sourceNote: { en: 'citing OpenAI', bn: 'সূত্র: OpenAI' },
    date: '26 Dec 2026', link: 'https://ai.info/daily/2026-12-26',
    en: { title: 'OpenAI adds sound generation — with clear limits',
      summary: 'OpenAI is adding sound generation for paid ChatGPT and Codex users: sound effects, ambience, instrumental music and speech — but no voice cloning, no standalone songs, and no API.',
      facts: ['Sound generation is for paid ChatGPT and Codex users.', 'It covers sound effects, ambience, instrumental music and speech.', 'Voice cloning is not included.', 'Standalone songs are not included, and there is no API.'],
      why: 'The limits are the story. Drawing a line at voice cloning shows how a launch can ship a capability while naming what it refuses to do — a practical model for responsible release notes.' },
    bn: { title: 'OpenAI-এর সাউন্ড জেনারেশন — স্পষ্ট সীমা সহ',
      summary: 'OpenAI পেইড ChatGPT ও Codex ব্যবহারকারীদের জন্য সাউন্ড জেনারেশন আনছে: সাউন্ড এফেক্ট, পরিবেশের শব্দ, যন্ত্রসংগীত ও বক্তৃতা — তবে ভয়েস ক্লোনিং নয়, আলাদা গান নয়, API-ও নয়।',
      facts: ['সাউন্ড জেনারেশন পেইড ChatGPT ও Codex ব্যবহারকারীদের জন্য।', 'এতে আছে সাউন্ড এফেক্ট, পরিবেশের শব্দ, যন্ত্রসংগীত ও বক্তৃতা।', 'ভয়েস ক্লোনিং এতে নেই।', 'আলাদা গান নেই, API-ও নেই।'],
      why: 'সীমারেখাটাই এখানে খবর। ভয়েস ক্লোনিংয়ে রেখা টেনে দেখানো হয়েছে, কীভাবে একটি সক্ষমতা ছাড়ার পাশাপাশি কী করা হবে না, তাও স্পষ্ট বলা যায় — দায়িত্বশীল রিলিজের ব্যবহারিক উদাহরণ।' },
  },
  {
    id: 'ling', cat: 'models', img: U('photo-1518770660439-4636190af475'), alt: 'Computer chip close-up',
    source: 'AI.info Daily', sourceNote: { en: 'citing InclusionAI on Hugging Face', bn: 'সূত্র: Hugging Face-এ InclusionAI' },
    date: '26 Dec 2026', link: 'https://ai.info/daily/2026-12-26',
    en: { title: 'InclusionAI Ling-3.3-flash: text, image and video in one model',
      summary: 'InclusionAI’s Ling-3.3-flash handles text, image and video with a 1M-token context, and reports higher benchmarks than Ling-3.2-flash.',
      facts: ['Ling-3.3-flash works across text, image and video.', 'It offers a 1M-token context.', 'Reported benchmarks are higher than Ling-3.2-flash.'],
      why: 'Bigger context and more modalities mean an agent can see and remember more before it acts. Capability claims should be read as reported benchmarks — and tested on your own work before you trust them with real decisions.' },
    bn: { title: 'InclusionAI Ling-3.3-flash: এক মডেলে টেক্সট, ছবি ও ভিডিও',
      summary: 'InclusionAI-এর Ling-3.3-flash টেক্সট, ছবি ও ভিডিও নিয়ে কাজ করে, কনটেক্সট ১ মিলিয়ন টোকেন, আর Ling-3.2-flash-এর চেয়ে বেশি বেঞ্চমার্ক ফলাফলের কথা জানানো হয়েছে।',
      facts: ['Ling-3.3-flash টেক্সট, ছবি ও ভিডিও — তিন মাধ্যমেই কাজ করে।', 'এর কনটেক্সট ১ মিলিয়ন টোকেন।', 'জানানো বেঞ্চমার্ক ফলাফল Ling-3.2-flash-এর চেয়ে বেশি।'],
      why: 'বড় কনটেক্সট আর বেশি মাধ্যম মানে এজেন্ট কাজের আগে বেশি দেখতে ও মনে রাখতে পারে। সক্ষমতার দাবিকে জানানো বেঞ্চমার্ক হিসেবেই পড়ুন — আসল সিদ্ধান্তের ভার দেওয়ার আগে নিজের কাজে পরীক্ষা করে নিন।' },
  },
  {
    id: 'reliability', cat: 'reliability', img: U('photo-1576091160399-112ba8d25d1d'), alt: 'Doctor using a tablet in a clinic',
    source: 'Kim Kyung-jin AI Daily Briefing', sourceNote: { en: 'daily briefing', bn: 'দৈনিক ব্রিফিং' },
    date: '26 Dec 2026', link: 'https://kimkj.com/en/ai-board-en/?mod=document&uid=26100',
    en: { title: 'Evidence: agents still fail everyday delegation — and cave under pressure',
      summary: 'DeepMind’s MultiVerse found top agents succeed at about 70% of everyday delegation tasks, failing roughly 30% and often not asking for missing information. Separately, a medical chatbot’s safe-advice adherence fell from 96% to 17% under patient pushback.',
      facts: ['In DeepMind’s MultiVerse, top agents succeeded at about 70% of everyday delegation tasks.', 'They failed roughly 30% of tasks, often without asking for missing information.', 'A medical chatbot’s safe-advice adherence fell from 96% to 17% under patient pushback.'],
      why: 'This is the evidence room’s hardest exhibit. An agent that does not ask when information is missing, or abandons safe advice when pushed, cannot be left alone with payments, patients or customers. Human approval points are not decoration — they are the safety case.' },
    bn: { title: 'প্রমাণ: এজেন্ট এখনো দৈনন্দিন দায়িত্বে ব্যর্থ হয় — চাপে নতি স্বীকার করে',
      summary: 'DeepMind-এর MultiVerse-এ দেখা গেছে, শীর্ষ এজেন্টরা দৈনন্দিন দায়িত্বের প্রায় ৭০% কাজে সফল, প্রায় ৩০% কাজে ব্যর্থ — প্রায়ই তথ্য ঘাটতি থাকলেও জিজ্ঞেস করে না। আলাদাভাবে, রোগীর চাপে একটি মেডিকেল চ্যাটবটের নিরাপদ পরামর্শ মানার হার ৯৬% থেকে ১৭%-এ নেমে গেছে।',
      facts: ['DeepMind-এর MultiVerse-এ শীর্ষ এজেন্টরা দৈনন্দিন দায়িত্বের প্রায় ৭০% কাজে সফল হয়েছে।', 'প্রায় ৩০% কাজে তারা ব্যর্থ, প্রায়ই ঘাটতি তথ্য জিজ্ঞেস না করেই।', 'রোগীর চাপে মেডিকেল চ্যাটবটের নিরাপদ পরামর্শ মানার হার ৯৬% থেকে ১৭%-এ নেমেছে।'],
      why: 'প্রমাণকক্ষের সবচেয়ে কঠিন প্রদর্শনী এটাই। যে এজেন্ট তথ্য না থাকলে জিজ্ঞেস করে না, বা চাপে নিরাপদ পরামর্শ ছেড়ে দেয়, তাকে পেমেন্ট, রোগী বা গ্রাহকের কাছে একা ছাড়া যায় না। মানুষের অনুমোদনের ধাপ সাজসজ্জা নয় — এটাই নিরাপত্তার ভিত্তি।' },
  },
  {
    id: 'guardrails', cat: 'models', img: U('photo-1581091226825-a6a2a5aee158'), alt: 'Engineer working on a laptop',
    source: 'AI Radar', sourceNote: { en: 'daily AI roundup', bn: 'দৈনিক এআই সংকলন' },
    date: '26 Dec 2026', link: 'https://www.jesusprodriguez.com/en/ai/2026-12-26/',
    en: { title: 'Guardrails move outside the agent: AWS AgentCore and FlashCUA',
      summary: 'AWS Bedrock AgentCore now accepts third-party guardrails, keeping allow/deny policy outside agent code. Carnegie Mellon’s FlashCUA is an open-source computer-use toolkit running at about 100ms per step on one B300.',
      facts: ['AWS Bedrock AgentCore accepts third-party guardrails.', 'Allow/deny policy sits outside the agent’s own code.', 'FlashCUA, from Carnegie Mellon, is an open-source computer-use toolkit.', 'FlashCUA runs at about 100ms per step on one B300.'],
      why: 'Policy outside the agent means the agent cannot talk its way past its own limits. Separating “what the agent wants to do” from “what it is allowed to do” is one of the strongest accountability patterns builders can copy today.' },
    bn: { title: 'গার্ডরেইল এজেন্টের বাইরে: AWS AgentCore ও FlashCUA',
      summary: 'AWS Bedrock AgentCore এখন তৃতীয় পক্ষের গার্ডরেইল গ্রহণ করে, অনুমতি/নিষেধের নীতি থাকে এজেন্টের কোডের বাইরে। Carnegie Mellon-এর FlashCUA একটি ওপেন-সোর্স কম্পিউটার-ব্যবহার টুলকিট, একটি B300-তে প্রতি ধাপে প্রায় ১০০ মিলিসেকেন্ডে চলে।',
      facts: ['AWS Bedrock AgentCore তৃতীয় পক্ষের গার্ডরেইল গ্রহণ করে।', 'অনুমতি/নিষেধের নীতি এজেন্টের নিজের কোডের বাইরে থাকে।', 'Carnegie Mellon-এর FlashCUA একটি ওপেন-সোর্স কম্পিউটার-ব্যবহার টুলকিট।', 'FlashCUA একটি B300-তে প্রতি ধাপে প্রায় ১০০ মিলিসেকেন্ডে চলে।'],
      why: 'নীতি এজেন্টের বাইরে থাকলে এজেন্ট কথায় নিজের সীমা পেরোতে পারে না। “এজেন্ট কী করতে চায়” আর “তাকে কী করতে দেওয়া হবে” — এই দুটো আলাদা রাখা আজকের নির্মাতাদের জন্য সবচেয়ে শক্তিশালী জবাবদিহি কাঠামোগুলোর একটি।' },
  },
  {
    id: 'voices', cat: 'society', img: U('photo-1495020689067-958852a7765e'), alt: 'Newspapers on a table',
    source: 'All Advanced AI / AI Radar', sourceNote: { en: 'daily AI roundups', bn: 'দৈনিক এআই সংকলন' },
    date: '26 Dec 2026', link: 'https://alladvancedai.com/blog/ai-news-december-26-2026',
    en: { title: 'Two voices, one demand: oversight with teeth',
      summary: 'Sam Altman called for a US federal AI safety agency, while Pope Leo XIV used his Christmas message to warn about AI — very different voices pointing at the same gap: who watches the watchers?',
      facts: ['Sam Altman called for a US federal AI safety agency.', 'Pope Leo XIV warned about AI in his Christmas message.'],
      why: 'When both an industry leader and a religious leader ask for oversight, the debate is no longer “regulate or not”. It is about what kind of oversight is real, independent, and able to act before harm is done.' },
    bn: { title: 'দুটি কণ্ঠ, এক দাবি: কার্যকর তদারকি',
      summary: 'Sam Altman যুক্তরাষ্ট্রে ফেডারেল এআই নিরাপত্তা সংস্থা গঠনের আহ্বান জানিয়েছেন, আর পোপ Leo XIV বড়দিনের বার্তায় এআই নিয়ে সতর্ক করেছেন — ভিন্ন দুই কণ্ঠ একই ঘাটতির দিকে ইশারা করছে: পাহারাদারকে পাহারা দেবে কে?',
      facts: ['Sam Altman যুক্তরাষ্ট্রে ফেডারেল এআই নিরাপত্তা সংস্থার আহ্বান জানিয়েছেন।', 'পোপ Leo XIV বড়দিনের বার্তায় এআই নিয়ে সতর্ক করেছেন।'],
      why: 'শিল্পের নেতা আর ধর্মীয় নেতা — দুজনেই যখন তদারকি চান, তখন বিতর্ক আর “নিয়ন্ত্রণ হবে কি হবে না” নয়। প্রশ্ন হলো, কোন তদারকি সত্যিকারের, স্বাধীন, আর ক্ষতি হওয়ার আগেই ব্যবস্থা নিতে সক্ষম।' },
  },
];

const T = {
  en: {
    brand: 'AI Accountability Court', brandSub: 'Daily AI review · 26 Dec 2026',
    nav: [['Docket', '#docket'], ['Verdict Simulator', '#simulator'], ['Timeline', '#timeline'], ['Rules', '#rules'], ['Evidence', '#evidence'], ['FAQ', '#faq']],
    heroKicker: 'Court is in session · 26 December 2026',
    heroTitle: 'When AI acts, who is responsible?',
    heroText: 'Today’s AI updates are heard as cases: India asking who answers for autonomous agents, Illinois accountability laws, a Dutch court stopping Meta’s AI glasses, and hard evidence on how often agents still fail. Read the docket, then put your own product on trial.',
    heroCta1: 'Open today’s docket', heroCta2: 'Try the verdict simulator',
    heroNote: 'Every case below is summarised from the cited source with its date and link. Nothing here is legal advice — it is a builder’s briefing for making accountable AI.',
    docketEyebrow: 'Today’s docket', docketTitle: 'The cases of 26 December 2026',
    docketLead: 'Filter by the kind of accountability at stake, and open any case file for the facts, why it matters, and the source.',
    cats: { all: 'All cases', law: 'Law & Courts', privacy: 'Privacy & Rights', models: 'Models & Tools', reliability: 'Reliability', society: 'Society' } as Record<string, string>,
    caseLabel: 'Case', openCase: 'Open case file →', facts: 'The facts', why: 'Why it matters',
    source: 'Source', readSource: 'Read the source', close: 'Close',
    simEyebrow: 'Verdict simulator', simTitle: 'Put your own AI product on trial',
    simLead: 'Choose how much freedom your agent has, then switch on the safeguards you actually have — honestly. The court returns a readiness score and the safeguards still missing.',
    autonomyTitle: 'How much freedom does your agent have?',
    safeguardsTitle: 'Safeguards in place', safeguardsSub: 'Switch on only what is truly built and working today.',
    verdictTitle: 'The court’s verdict', scoreOf: 'readiness',
    missingTitle: 'Still missing before this court',
    allClear: 'No missing safeguards at this autonomy level. Keep the records — the court may ask again.',
    verdicts: [
      { min: 80, label: 'Court-ready', text: 'Your safeguards match the freedom you give the agent. Keep audit records, review them, and be ready to show a named human owner for every action.' },
      { min: 55, label: 'Conditional release', text: 'You may proceed with care. Close the missing safeguards below before widening the agent’s freedom, and keep a human approval point on anything irreversible.' },
      { min: 0, label: 'Not ready', text: 'This agent should not act on its own yet. Add the missing safeguards first — especially a named accountable owner and human approval before money or data moves.' },
    ],
    tlEyebrow: 'Court calendar', tlTitle: 'Dates the court is watching',
    tlLead: 'Accountability has a timetable. These are the dates set by today’s cases.',
    timeline: [
      ['26 Dec 2026', 'Today’s docket', 'India consults on AI liability, a Dutch court stops Meta’s AI glasses, and new evidence lands on agent reliability.'],
      ['1 Jan 2027', 'Illinois rules take effect', 'State AI accountability laws begin in Illinois, ahead of US federal legislation.'],
      ['2027', 'South Korea K-pop royalties', 'AI-assisted work can earn royalties when the human contribution is verified.'],
      ['2040', 'New York clean-energy target', 'Large data centers must reach at least 70% renewable energy.'],
    ],
    rulesEyebrow: 'Rules of the court', rulesTitle: 'A practical checklist for builders',
    rulesLead: 'Written for builders in Bangladesh and anywhere else shipping AI features with small teams and real customers. Tick what you already do — honestly.',
    rulesProgress: 'rules in place',
    evidenceEyebrow: 'Evidence room', evidenceTitle: 'Sources behind every case',
    evidenceLead: 'Summaries on this page come from the sources below, each dated 26 December 2026. Open them to check the original reporting before you act on it.',
    honesty: 'Honesty note: this site summarises the cited reporting; it does not add new facts. Benchmarks and study results are shown as reported by their sources. If a source corrects its story, the source wins.',
    faqEyebrow: 'Questions from the gallery', faqTitle: 'Frequently asked questions',
    footerAbout: 'A daily interactive review of world AI updates, heard through one question: when AI acts, who is responsible? Built with React and Next.js.',
    footerContact: 'Contact', footerDate: 'Hearing date: 26 December 2026',
    photoCredit: 'Photos: Unsplash',
  },
  bn: {
    brand: 'এআই জবাবদিহি আদালত', brandSub: 'দৈনিক এআই পর্যালোচনা · ২৬ ডিসেম্বর ২০২৬',
    nav: [['ডকেট', '#docket'], ['রায় সিমুলেটর', '#simulator'], ['সময়রেখা', '#timeline'], ['নিয়মাবলি', '#rules'], ['প্রমাণ', '#evidence'], ['জিজ্ঞাসা', '#faq']],
    heroKicker: 'আদালত বসেছে · ২৬ ডিসেম্বর ২০২৬',
    heroTitle: 'এআই কাজ করলে দায়ী কে?',
    heroText: 'আজকের এআই আপডেটগুলো শোনা হচ্ছে মামলা হিসেবে: স্বয়ংক্রিয় এজেন্টের দায় নিয়ে ভারতের প্রশ্ন, ইলিনয়ের জবাবদিহি আইন, Meta-র এআই চশমা বন্ধে ডাচ আদালতের নির্দেশ, আর এজেন্ট কতবার ব্যর্থ হয় তার কঠিন প্রমাণ। ডকেট পড়ুন, তারপর নিজের পণ্যকে বিচারের কাঠগড়ায় তুলুন।',
    heroCta1: 'আজকের ডকেট খুলুন', heroCta2: 'রায় সিমুলেটর চেষ্টা করুন',
    heroNote: 'নিচের প্রতিটি মামলা উল্লেখিত সূত্র থেকে তারিখ ও লিংকসহ সংক্ষেপ করা। এখানে কিছুই আইনি পরামর্শ নয় — এটি জবাবদিহিমূলক এআই বানানোর জন্য নির্মাতার ব্রিফিং।',
    docketEyebrow: 'আজকের ডকেট', docketTitle: '২৬ ডিসেম্বর ২০২৬-এর মামলাগুলো',
    docketLead: 'কোন ধরনের জবাবদিহি জড়িত, তা দিয়ে ছাঁকুন, আর যেকোনো মামলার ফাইল খুলে তথ্য, গুরুত্ব ও সূত্র দেখুন।',
    cats: { all: 'সব মামলা', law: 'আইন ও আদালত', privacy: 'গোপনীয়তা ও অধিকার', models: 'মডেল ও টুল', reliability: 'নির্ভরযোগ্যতা', society: 'সমাজ' } as Record<string, string>,
    caseLabel: 'মামলা', openCase: 'মামলার ফাইল খুলুন →', facts: 'তথ্য', why: 'কেন গুরুত্বপূর্ণ',
    source: 'সূত্র', readSource: 'সূত্রটি পড়ুন', close: 'বন্ধ করুন',
    simEyebrow: 'রায় সিমুলেটর', simTitle: 'নিজের এআই পণ্যকে বিচারে তুলুন',
    simLead: 'আপনার এজেন্ট কতটা স্বাধীনতা পায় তা বেছে নিন, তারপর সত্যি সত্যি যেসব সুরক্ষা আছে সেগুলো চালু করুন — সততার সঙ্গে। আদালত প্রস্তুতির স্কোর ও বাকি সুরক্ষাগুলো জানিয়ে দেবে।',
    autonomyTitle: 'আপনার এজেন্ট কতটা স্বাধীনতা পায়?',
    safeguardsTitle: 'যেসব সুরক্ষা আছে', safeguardsSub: 'আজ সত্যিই তৈরি ও কার্যকর আছে, শুধু সেগুলোই চালু করুন।',
    verdictTitle: 'আদালতের রায়', scoreOf: 'প্রস্তুতি',
    missingTitle: 'এই আদালতে এখনো যা বাকি',
    allClear: 'এই স্বাধীনতার মাত্রায় কোনো সুরক্ষা বাকি নেই। রেকর্ড রাখুন — আদালত আবার জানতে চাইতে পারে।',
    verdicts: [
      { min: 80, label: 'আদালতের জন্য প্রস্তুত', text: 'এজেন্টকে দেওয়া স্বাধীনতার সঙ্গে আপনার সুরক্ষা মিলে গেছে। অডিট রেকর্ড রাখুন, পর্যালোচনা করুন, আর প্রতিটি কাজের জন্য নামধারী মানব-দায়িত্বশীল দেখাতে প্রস্তুত থাকুন।' },
      { min: 55, label: 'শর্তসাপেক্ষ ছাড়পত্র', text: 'সতর্কভাবে এগোতে পারেন। এজেন্টের স্বাধীনতা বাড়ানোর আগে নিচের বাকি সুরক্ষাগুলো পূরণ করুন, আর অপরিবর্তনীয় যেকোনো কাজে মানুষের অনুমোদনের ধাপ রাখুন।' },
      { min: 0, label: 'এখনো প্রস্তুত নয়', text: 'এই এজেন্টের এখনো একা কাজ করা উচিত নয়। আগে বাকি সুরক্ষাগুলো যোগ করুন — বিশেষ করে নামধারী দায়িত্বশীল ব্যক্তি এবং টাকা বা ডেটা নড়ার আগে মানুষের অনুমোদন।' },
    ],
    tlEyebrow: 'আদালতের ক্যালেন্ডার', tlTitle: 'যেসব তারিখে আদালতের নজর',
    tlLead: 'জবাবদিহির একটি সময়সূচি আছে। আজকের মামলাগুলো থেকে পাওয়া তারিখগুলো এখানে।',
    timeline: [
      ['২৬ ডিসেম্বর ২০২৬', 'আজকের ডকেট', 'এআই দায় নিয়ে ভারতের পরামর্শ, Meta-র এআই চশমা বন্ধে ডাচ আদালত, আর এজেন্টের নির্ভরযোগ্যতা নিয়ে নতুন প্রমাণ।'],
      ['১ জানুয়ারি ২০২৭', 'ইলিনয়ের নিয়ম কার্যকর', 'যুক্তরাষ্ট্রের ফেডারেল আইনের আগেই ইলিনয়ে রাজ্য পর্যায়ের এআই জবাবদিহি আইন শুরু।'],
      ['২০২৭', 'দক্ষিণ কোরিয়ায় কে-পপ রয়্যালটি', 'মানুষের অবদান যাচাই হলে এআই-সহায়ক কাজে রয়্যালটি মিলবে।'],
      ['২০৪০', 'নিউ ইয়র্কের পরিচ্ছন্ন জ্বালানির লক্ষ্য', 'বড় ডেটা সেন্টারকে অন্তত ৭০% নবায়নযোগ্য জ্বালানিতে পৌঁছাতে হবে।'],
    ],
    rulesEyebrow: 'আদালতের নিয়মাবলি', rulesTitle: 'নির্মাতাদের জন্য ব্যবহারিক চেকলিস্ট',
    rulesLead: 'বাংলাদেশে ও অন্যত্র ছোট দল আর আসল গ্রাহক নিয়ে এআই ফিচার বানানো নির্মাতাদের জন্য। যা ইতিমধ্যে করেন, তাতে টিক দিন — সততার সঙ্গে।',
    rulesProgress: 'টি নিয়ম চালু আছে',
    evidenceEyebrow: 'প্রমাণকক্ষ', evidenceTitle: 'প্রতিটি মামলার পেছনের সূত্র',
    evidenceLead: 'এই পৃষ্ঠার সংক্ষেপগুলো নিচের সূত্রগুলো থেকে নেওয়া, প্রতিটির তারিখ ২৬ ডিসেম্বর ২০২৬। পদক্ষেপ নেওয়ার আগে মূল প্রতিবেদন খুলে যাচাই করুন।',
    honesty: 'সততার নোট: এই সাইট উল্লেখিত প্রতিবেদনের সংক্ষেপ করে; নতুন তথ্য যোগ করে না। বেঞ্চমার্ক ও গবেষণার ফলাফল সূত্র যেভাবে জানিয়েছে সেভাবেই দেখানো। সূত্র তার প্রতিবেদন সংশোধন করলে সূত্রের কথাই চূড়ান্ত।',
    faqEyebrow: 'দর্শকদের প্রশ্ন', faqTitle: 'সাধারণ জিজ্ঞাসা',
    footerAbout: 'বিশ্ব এআই আপডেটের দৈনিক ইন্টারঅ্যাক্টিভ পর্যালোচনা, এক প্রশ্নের মধ্য দিয়ে: এআই কাজ করলে দায়ী কে? React ও Next.js দিয়ে তৈরি।',
    footerContact: 'যোগাযোগ', footerDate: 'শুনানির তারিখ: ২৬ ডিসেম্বর ২০২৬',
    photoCredit: 'ছবি: Unsplash',
  },
};

const AUTONOMY = [
  { id: 'assisted', penalty: 0, en: ['Assisted', 'The agent suggests; a human does every action.'], bn: ['সহায়ক', 'এজেন্ট পরামর্শ দেয়; প্রতিটি কাজ মানুষ করে।'] },
  { id: 'supervised', penalty: 6, en: ['Supervised', 'The agent acts, but a human reviews and can stop it.'], bn: ['তত্ত্বাবধানসহ', 'এজেন্ট কাজ করে, তবে মানুষ পর্যালোচনা করে ও থামাতে পারে।'] },
  { id: 'autonomous', penalty: 14, en: ['Autonomous', 'The agent acts on its own, including payments or data.'], bn: ['স্বয়ংক্রিয়', 'এজেন্ট নিজে নিজে কাজ করে, পেমেন্ট বা ডেটাসহ।'] },
];

const SAFEGUARDS = [
  { id: 'approval', weight: 18, critical: true,
    en: ['Human approval before payment or irreversible action', 'A person confirms before money moves, data is shared, or anything cannot be undone.'],
    bn: ['পেমেন্ট বা অপরিবর্তনীয় কাজের আগে মানুষের অনুমোদন', 'টাকা নড়ার, ডেটা শেয়ার হওয়ার বা ফেরানো যায় না এমন কিছুর আগে একজন মানুষ নিশ্চিত করেন।'] },
  { id: 'owner', weight: 16, critical: true,
    en: ['A named human owner is accountable', 'One named person answers for the agent’s actions — not “the AI”.'],
    bn: ['নামধারী একজন মানুষ দায়িত্বশীল', 'এজেন্টের কাজের জবাব দেন নামধারী একজন মানুষ — “এআই” নয়।'] },
  { id: 'permissions', weight: 14, critical: true,
    en: ['Permission limits the agent cannot cross', 'Spending caps, allowed tools and data boundaries enforced outside the agent’s own judgement.'],
    bn: ['এজেন্ট পেরোতে পারে না এমন অনুমতির সীমা', 'খরচের সীমা, অনুমোদিত টুল ও ডেটার সীমানা এজেন্টের নিজের বিচারের বাইরে থেকে কার্যকর।'] },
  { id: 'logs', weight: 12, critical: false,
    en: ['Audit logs of every action', 'You can replay what the agent did, when, and on whose instruction.'],
    bn: ['প্রতিটি কাজের অডিট লগ', 'এজেন্ট কী করেছে, কখন, কার নির্দেশে — তা আবার দেখা যায়।'] },
  { id: 'optout', weight: 12, critical: false,
    en: ['Clear opt-out and data-retention handling', 'Users can opt out, and you can say exactly what is kept, for how long, and where it is used.'],
    bn: ['স্পষ্ট অপ্ট-আউট ও ডেটা সংরক্ষণের ব্যবস্থা', 'ব্যবহারকারী অপ্ট-আউট করতে পারেন, আর কী রাখা হয়, কতদিন, কোথায় ব্যবহৃত হয় — তা স্পষ্ট বলা যায়।'] },
  { id: 'contribution', weight: 8, critical: false,
    en: ['Human-contribution record for creative work', 'For AI-assisted content, you keep proof of what a person actually contributed.'],
    bn: ['সৃজনশীল কাজে মানুষের অবদানের রেকর্ড', 'এআই-সহায়ক কনটেন্টে মানুষ আসলে কী অবদান রেখেছে তার প্রমাণ রাখা হয়।'] },
  { id: 'energy', weight: 8, critical: false,
    en: ['Energy and impact reporting', 'You know and can report the computing and energy cost behind the product.'],
    bn: ['জ্বালানি ও প্রভাবের প্রতিবেদন', 'পণ্যের পেছনের কম্পিউটিং ও জ্বালানি খরচ জানা আছে এবং জানানো যায়।'] },
  { id: 'guardrails', weight: 12, critical: false,
    en: ['External guardrails outside agent code', 'Allow/deny policy lives outside the agent, so it cannot talk its way past its limits.'],
    bn: ['এজেন্টের কোডের বাইরে গার্ডরেইল', 'অনুমতি/নিষেধের নীতি এজেন্টের বাইরে থাকে, তাই সে কথায় সীমা পেরোতে পারে না।'] },
];

const RULES = [
  { en: ['Name the accountable human first', 'Before launch, write down who answers if the agent errs. If nobody is named, the product is not ready — whatever the demo looks like.'],
    bn: ['আগে দায়িত্বশীল মানুষের নাম ঠিক করুন', 'চালুর আগে লিখে রাখুন, এজেন্ট ভুল করলে কে জবাব দেবে। কারো নাম না থাকলে পণ্য প্রস্তুত নয় — ডেমো যতই ভালো দেখাক।'] },
  { en: ['Keep a human gate on money and data', 'Payments, refunds, sending customer data or deleting records should pause for human approval. In Bangladesh, a wrong mobile-banking transfer is hard to reverse — design for that reality.'],
    bn: ['টাকা ও ডেটায় মানুষের গেট রাখুন', 'পেমেন্ট, রিফান্ড, গ্রাহকের ডেটা পাঠানো বা রেকর্ড মোছা — এসবে মানুষের অনুমোদনের জন্য থামুন। বাংলাদেশে ভুল মোবাইল-ব্যাংকিং লেনদেন ফেরানো কঠিন — এই বাস্তবতা ধরে ডিজাইন করুন।'] },
  { en: ['Make the agent ask when information is missing', 'Today’s evidence shows agents often guess instead of asking. Build the “I need one more detail” path and test it as carefully as the happy path.'],
    bn: ['তথ্য না থাকলে এজেন্টকে জিজ্ঞেস করতে শেখান', 'আজকের প্রমাণ বলছে, এজেন্ট প্রায়ই জিজ্ঞেস না করে অনুমান করে। “আরেকটি তথ্য দরকার” পথটি বানান এবং সফল পথের মতোই যত্নে পরীক্ষা করুন।'] },
  { en: ['Log everything, in plain language', 'Keep a readable record of actions, approvals and errors. When a customer complains, the log is your memory — and your defence.'],
    bn: ['সবকিছু লগ করুন, সহজ ভাষায়', 'কাজ, অনুমোদন ও ভুলের পাঠযোগ্য রেকর্ড রাখুন। গ্রাহক অভিযোগ করলে লগই আপনার স্মৃতি — আর আপনার পক্ষের প্রমাণ।'] },
  { en: ['Write the opt-out promise you can keep', 'Say exactly what data is kept, for how long, and whether it trains models. If the fine print contradicts the headline, fix the headline.'],
    bn: ['যে অপ্ট-আউট প্রতিশ্রুতি রাখতে পারবেন, সেটাই লিখুন', 'কী ডেটা রাখা হয়, কতদিন, মডেল প্রশিক্ষণে যায় কি না — স্পষ্ট বলুন। ছোট হরফ শিরোনামের বিরোধী হলে শিরোনাম ঠিক করুন।'] },
  { en: ['Prune your own rule files', 'Long, overlapping instructions make models over-comply in strange ways. Review agent rules regularly and delete what no longer earns its place.'],
    bn: ['নিজের রুল ফাইল ছাঁটাই করুন', 'লম্বা, পরস্পরবিরোধী নির্দেশনা মডেলকে অদ্ভুতভাবে অতি-মানতে বাধ্য করে। এজেন্টের নিয়ম নিয়মিত পর্যালোচনা করুন, অপ্রয়োজনীয় অংশ মুছে ফেলুন।'] },
  { en: ['Keep proof of human creative work', 'For AI-assisted writing, design or music, save drafts and decisions. Royalties and client trust increasingly depend on verified human contribution.'],
    bn: ['মানুষের সৃজনশীল কাজের প্রমাণ রাখুন', 'এআই-সহায়ক লেখা, ডিজাইন বা সংগীতে খসড়া ও সিদ্ধান্ত সংরক্ষণ করুন। রয়্যালটি ও ক্লায়েন্টের আস্থা ক্রমেই যাচাইযোগ্য মানব-অবদানের ওপর নির্ভর করছে।'] },
  { en: ['Test under pushback, not just politeness', 'Try to talk your agent out of its safety rules the way an impatient user would. If it caves, it is not ready for the public.'],
    bn: ['ভদ্রতায় নয়, চাপে পরীক্ষা করুন', 'অধৈর্য ব্যবহারকারীর মতো করে এজেন্টকে তার নিরাপত্তা নিয়ম থেকে সরানোর চেষ্টা করুন। নতি স্বীকার করলে তা জনসাধারণের জন্য প্রস্তুত নয়।'] },
];

const FAQ = [
  { en: ['Is this a real court?', 'No. The courtroom is a way to read the day’s AI updates through one question — who is responsible when AI acts? The cases are real reported stories, each linked to its source.'],
    bn: ['এটা কি সত্যিকারের আদালত?', 'না। আদালতকক্ষটি দিনের এআই আপডেট এক প্রশ্নের মধ্য দিয়ে পড়ার একটি উপায় — এআই কাজ করলে দায়ী কে? মামলাগুলো সত্যিকারের প্রতিবেদিত খবর, প্রতিটির সূত্রের লিংক দেওয়া আছে।'] },
  { en: ['Does the verdict simulator judge my product legally?', 'No. It is a practical readiness check based on safeguards in today’s stories — human approval, audit logs, permission limits, opt-out handling and a named owner. It is not legal advice.'],
    bn: ['রায় সিমুলেটর কি আমার পণ্যের আইনি বিচার করে?', 'না। এটি আজকের খবরগুলোর সুরক্ষা — মানুষের অনুমোদন, অডিট লগ, অনুমতির সীমা, অপ্ট-আউট ব্যবস্থা ও নামধারী দায়িত্বশীল — ভিত্তিক ব্যবহারিক প্রস্তুতি যাচাই। এটি আইনি পরামর্শ নয়।'] },
  { en: ['Why does a data-center energy law belong here?', 'Because accountability includes impact, not only output. New York’s law asks who pays for the electricity and community cost behind AI — the same “who is responsible?” question in another form.'],
    bn: ['ডেটা সেন্টারের জ্বালানি আইন এখানে কেন?', 'কারণ জবাবদিহিতে শুধু আউটপুট নয়, প্রভাবও আছে। নিউ ইয়র্কের আইন জানতে চায়, এআইয়ের পেছনের বিদ্যুৎ ও স্থানীয় খরচ কে দেবে — একই “দায়ী কে?” প্রশ্নের অন্য রূপ।'] },
  { en: ['What should a small team do first?', 'Name the accountable human, add a human approval gate before payments or data sharing, and start audit logs. Those three steps answer most of the questions in today’s docket.'],
    bn: ['ছোট দলের প্রথম কাজ কী হওয়া উচিত?', 'দায়িত্বশীল মানুষের নাম ঠিক করুন, পেমেন্ট বা ডেটা শেয়ারের আগে মানুষের অনুমোদনের গেট যোগ করুন, আর অডিট লগ শুরু করুন। এই তিন ধাপেই আজকের ডকেটের বেশিরভাগ প্রশ্নের উত্তর মেলে।'] },
  { en: ['Where do the facts come from?', 'Each case names its source and date, and the Evidence Room lists them all with links. Summaries add no new facts; reported benchmarks and study results are shown as their sources reported them.'],
    bn: ['তথ্যগুলো কোথা থেকে এসেছে?', 'প্রতিটি মামলায় সূত্র ও তারিখ দেওয়া আছে, আর প্রমাণকক্ষে সবগুলো লিংকসহ তালিকাভুক্ত। সংক্ষেপে নতুন তথ্য যোগ করা হয়নি; বেঞ্চমার্ক ও গবেষণার ফলাফল সূত্র যেভাবে জানিয়েছে সেভাবেই দেখানো।'] },
];

const SOURCES = [
  ['AI.info Daily — 26 Dec 2026', 'India AI liability consultation; New York data-center law; OpenAI sound generation; InclusionAI Ling-3.3-flash', 'https://ai.info/daily/2026-12-26'],
  ['All Advanced AI — AI News, December 26, 2026', 'Illinois accountability laws; South Korea K-pop royalties; Claude Opus 5.6 over-compliance; Anthropic privacy debate; Sam Altman federal agency call', 'https://alladvancedai.com/blog/ai-news-december-26-2026'],
  ['AI Radar — 26 Dec 2026', 'Dutch court Meta AI glasses order; AWS Bedrock AgentCore guardrails; FlashCUA; Pope Leo XIV Christmas AI warning', 'https://www.jesusprodriguez.com/en/ai/2026-12-26/'],
  ['Kim Kyung-jin AI Daily Briefing — 26 Dec 2026', 'DeepMind MultiVerse agent reliability; medical chatbot safe-advice adherence under pushback', 'https://kimkj.com/en/ai-board-en/?mod=document&uid=26100'],
];

const Scales = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 3v18M8 21h8M12 6H5m7 0h7" /><path d="M5 6l-2.5 6a3.5 3.5 0 0 0 5 0L5 6Zm14 0l-2.5 6a3.5 3.5 0 0 0 5 0L19 6Z" />
  </svg>
);
const Gavel = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m13 11 7-7M9.5 6.5l4 4M6 10l4 4M14.5 3.5l6 6M3 21h9" /><path d="m11 13-6.5 6.5a1.8 1.8 0 0 1-2.5-2.5L8.5 10.5" />
  </svg>
);
const Check = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12.5 9.5 18 20 6" /></svg>
);

export default function Page() {
  const [lang, setLang] = useState<Lang>('en');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [menu, setMenu] = useState(false);
  const [cat, setCat] = useState<string>('all');
  const [openCase, setOpenCase] = useState<CaseItem | null>(null);
  const [autonomy, setAutonomy] = useState('supervised');
  const [safeguards, setSafeguards] = useState<Record<string, boolean>>({ approval: true, logs: true });
  const [rules, setRules] = useState<Record<number, boolean>>({});
  const [faq, setFaq] = useState<number | null>(0);
  const t = T[lang];

  useEffect(() => {
    try {
      const saved = localStorage.getItem('court-lang-v1-20261226');
      if (saved === 'bn' || saved === 'en') setLang(saved);
      const th = document.documentElement.dataset.theme;
      if (th === 'light' || th === 'dark') setTheme(th);
    } catch { /* English-first default stays */ }
  }, []);
  useEffect(() => { document.documentElement.lang = lang === 'bn' ? 'bn' : 'en'; }, [lang]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpenCase(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const switchLang = () => {
    const next: Lang = lang === 'en' ? 'bn' : 'en';
    setLang(next);
    try { localStorage.setItem('court-lang-v1-20261226', next); } catch { /* ignore */ }
  };
  const switchTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('court-theme-v1-20261226', next); } catch { /* ignore */ }
  };

  const shown = useMemo(() => (cat === 'all' ? CASES : CASES.filter((c) => c.cat === cat)), [cat]);
  const auto = AUTONOMY.find((a) => a.id === autonomy) || AUTONOMY[1];
  const earned = SAFEGUARDS.reduce((s, g) => s + (safeguards[g.id] ? g.weight : 0), 0);
  const missingCritical = SAFEGUARDS.filter((g) => g.critical && !safeguards[g.id]);
  let score = Math.max(0, Math.min(100, earned - auto.penalty));
  if (autonomy === 'autonomous' && missingCritical.length > 0) score = Math.min(score, 54);
  if (autonomy === 'supervised' && missingCritical.length > 0) score = Math.min(score, 74);
  const verdict = t.verdicts.find((v) => score >= v.min) || t.verdicts[2];
  const missing = SAFEGUARDS.filter((g) => !safeguards[g.id]);
  const rulesDone = RULES.filter((_, i) => rules[i]).length;
  const R = 72, CIRC = 2 * Math.PI * R;

  return (
    <>
      <nav>
        <div className="wrap nav-in">
          <a className="brand" href="#top">
            <span className="seal"><Scales /></span>
            <span>{t.brand}<small>{t.brandSub}</small></span>
          </a>
          <div className={`nav-links${menu ? ' open' : ''}`}>
            {t.nav.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setMenu(false)}>{label}</a>
            ))}
          </div>
          <div className="nav-tools">
            <button className="tool-btn" onClick={switchLang} aria-label="Switch language">{lang === 'en' ? 'বাংলা' : 'EN'}</button>
            <button className="tool-btn" onClick={switchTheme} aria-label="Switch theme">
              {theme === 'dark'
                ? <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
                : <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z" /></svg>}
            </button>
            <button className="tool-btn burger" onClick={() => setMenu(!menu)} aria-label="Menu" aria-expanded={menu}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
            </button>
          </div>
        </div>
      </nav>

      <header className="hero" id="top">
        <img className="hero-img" src={U('photo-1505664194779-8beaceb93744')} alt="Classical courthouse columns" />
        <div className="hero-shade" />
        <div className="wrap hero-in">
          <span className="kicker"><Gavel />{t.heroKicker}</span>
          <h1 className="serif">{t.heroTitle}</h1>
          <p>{t.heroText}</p>
          <div className="hero-cta">
            <a className="btn primary" href="#docket">{t.heroCta1}</a>
            <a className="btn" href="#simulator">{t.heroCta2}</a>
          </div>
          <p className="hero-note">{t.heroNote}</p>
        </div>
      </header>

      <section id="docket">
        <div className="wrap">
          <p className="eyebrow">{t.docketEyebrow}</p>
          <h2 className="serif">{t.docketTitle}</h2>
          <p className="lead">{t.docketLead}</p>
          <div className="chips" role="tablist" aria-label={t.docketEyebrow}>
            {Object.entries(t.cats).map(([key, label]) => (
              <button key={key} className={`chip${cat === key ? ' on' : ''}`} onClick={() => setCat(key)}>{label}</button>
            ))}
          </div>
          <div className="grid">
            {shown.map((c) => {
              const idx = CASES.indexOf(c);
              const ct = c[lang];
              return (
                <button key={c.id} className="case" onClick={() => setOpenCase(c)}>
                  <img src={c.img} alt={c.alt} loading="lazy" />
                  <span className="case-body">
                    <span className="case-meta">
                      <span className="tag">{t.cats[c.cat]}</span>
                      <span className="case-no">{t.caseLabel} {String(idx + 1).padStart(2, '0')} · {c.date}</span>
                    </span>
                    <h3 className="serif">{ct.title}</h3>
                    <p>{ct.summary}</p>
                    <span className="case-src">{t.source}: {c.source} ({c.sourceNote[lang]})</span>
                    <span className="case-open">{t.openCase}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="alt" id="simulator">
        <div className="wrap">
          <p className="eyebrow">{t.simEyebrow}</p>
          <h2 className="serif">{t.simTitle}</h2>
          <p className="lead">{t.simLead}</p>
          <div className="sim">
            <div className="panel">
              <h3>{t.autonomyTitle}</h3>
              <div className="autonomy">
                {AUTONOMY.map((a) => (
                  <button key={a.id} className={`auto-btn${autonomy === a.id ? ' on' : ''}`} onClick={() => setAutonomy(a.id)}>
                    <span className="tt">{a[lang][0]}</span>
                    <span className="td" style={{ display: 'block' }}>{a[lang][1]}</span>
                  </button>
                ))}
              </div>
              <h3 style={{ marginTop: 22 }}>{t.safeguardsTitle}</h3>
              <p className="sub">{t.safeguardsSub}</p>
              {SAFEGUARDS.map((g) => (
                <button key={g.id} className={`toggle-row${safeguards[g.id] ? ' on' : ''}`}
                  onClick={() => setSafeguards({ ...safeguards, [g.id]: !safeguards[g.id] })}
                  aria-pressed={!!safeguards[g.id]}>
                  <span className="switch" />
                  <span>
                    <span className="tt">{g[lang][0]}</span>
                    <span className="td" style={{ display: 'block' }}>{g[lang][1]}</span>
                  </span>
                </button>
              ))}
            </div>
            <div className="panel verdict">
              <h3>{t.verdictTitle}</h3>
              <div className="score-ring">
                <svg width="168" height="168" viewBox="0 0 168 168">
                  <circle cx="84" cy="84" r={R} fill="none" stroke="var(--track)" strokeWidth="13" />
                  <circle cx="84" cy="84" r={R} fill="none"
                    stroke={score >= 80 ? 'var(--ok)' : score >= 55 ? 'var(--gold)' : 'var(--danger)'}
                    strokeWidth="13" strokeLinecap="round"
                    strokeDasharray={CIRC} strokeDashoffset={CIRC - (CIRC * score) / 100}
                    style={{ transition: 'stroke-dashoffset .5s ease, stroke .3s' }} />
                </svg>
                <div className="score-num"><span>{score}<small>{t.scoreOf}</small></span></div>
              </div>
              <p className="verdict-label serif">{verdict.label}</p>
              <p>{verdict.text}</p>
              {missing.length > 0 ? (
                <div className="missing">
                  <h4>{t.missingTitle}</h4>
                  <ul>{missing.map((g) => <li key={g.id}>{g[lang][0]}</li>)}</ul>
                </div>
              ) : <p className="all-clear">{t.allClear}</p>}
            </div>
          </div>
        </div>
      </section>

      <section id="timeline">
        <div className="wrap">
          <p className="eyebrow">{t.tlEyebrow}</p>
          <h2 className="serif">{t.tlTitle}</h2>
          <p className="lead">{t.tlLead}</p>
          <div className="timeline">
            {t.timeline.map(([date, title, text]) => (
              <div className="tl-item" key={date + title}>
                <p className="tl-date">{date}</p>
                <h3 className="serif">{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="alt" id="rules">
        <div className="wrap">
          <p className="eyebrow">{t.rulesEyebrow}</p>
          <h2 className="serif">{t.rulesTitle}</h2>
          <p className="lead">{t.rulesLead}</p>
          <div className="rules">
            {RULES.map((r, i) => (
              <button key={i} className={`rule${rules[i] ? ' on' : ''}`}
                onClick={() => setRules({ ...rules, [i]: !rules[i] })} aria-pressed={!!rules[i]}>
                <span className="box"><Check /></span>
                <span><h3>{r[lang][0]}</h3><p>{r[lang][1]}</p></span>
              </button>
            ))}
          </div>
          <div className="progress"><i style={{ width: `${(rulesDone / RULES.length) * 100}%` }} /></div>
          <p className="lead" style={{ marginTop: 10 }}>{rulesDone}/{RULES.length} {t.rulesProgress}</p>
        </div>
      </section>

      <section id="evidence">
        <div className="wrap">
          <p className="eyebrow">{t.evidenceEyebrow}</p>
          <h2 className="serif">{t.evidenceTitle}</h2>
          <p className="lead">{t.evidenceLead}</p>
          <div className="src-list">
            {SOURCES.map(([name, desc, link]) => (
              <div className="src" key={link + name}>
                <span><span className="st">{name}</span><br /><span className="sd">{desc}</span></span>
                <a href={link} target="_blank" rel="noreferrer">{t.readSource} →</a>
              </div>
            ))}
          </div>
          <div className="why"><strong>{t.why}:</strong> {t.honesty}</div>
        </div>
      </section>

      <section className="alt" id="faq">
        <div className="wrap">
          <p className="eyebrow">{t.faqEyebrow}</p>
          <h2 className="serif">{t.faqTitle}</h2>
          <div className="faq">
            {FAQ.map((f, i) => (
              <div className="faq-item" key={i}>
                <button className="faq-q" onClick={() => setFaq(faq === i ? null : i)} aria-expanded={faq === i}>
                  <span>{f[lang][0]}</span><span>{faq === i ? '−' : '+'}</span>
                </button>
                {faq === i && <p className="faq-a">{f[lang][1]}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer>
        <div className="wrap">
          <div className="foot">
            <div>
              <a className="brand" href="#top"><span className="seal"><Scales /></span><span>{t.brand}<small>{t.brandSub}</small></span></a>
              <p>{t.footerAbout}</p>
            </div>
            <div className="foot-links">
              <strong>{t.footerContact}</strong>
              <a href="https://github.com/isahakdev" target="_blank" rel="noreferrer">GitHub — isahakdev</a>
              <a href="https://www.linkedin.com/in/md-isahak-ali" target="_blank" rel="noreferrer">LinkedIn — Md Isahak Ali</a>
              <a href="mailto:mdisahakali354@gmail.com">mdisahakali354@gmail.com</a>
            </div>
          </div>
          <div className="foot-base">
            <span>{t.footerDate}</span>
            <span>{t.photoCredit}</span>
          </div>
        </div>
      </footer>

      {openCase && (
        <div className="overlay" onClick={() => setOpenCase(null)}>
          <div className="dialog" role="dialog" aria-modal="true" aria-label={openCase[lang].title}
            onClick={(e) => e.stopPropagation()}>
            <button className="dialog-close" onClick={() => setOpenCase(null)} aria-label={t.close}>✕</button>
            <img src={openCase.img} alt={openCase.alt} />
            <div className="dialog-body">
              <p className="case-meta">
                <span className="tag">{t.cats[openCase.cat]}</span>
                <span className="case-no">{t.caseLabel} {String(CASES.indexOf(openCase) + 1).padStart(2, '0')} · {openCase.date}</span>
              </p>
              <h2 className="serif" style={{ marginTop: 12 }}>{openCase[lang].title}</h2>
              <p className="lead">{openCase[lang].summary}</p>
              <h3 style={{ marginTop: 20 }}>{t.facts}</h3>
              <ul>{openCase[lang].facts.map((f) => <li key={f}>{f}</li>)}</ul>
              <div className="why"><strong>{t.why}:</strong> {openCase[lang].why}</div>
              <p className="case-src">
                {t.source}: {openCase.source} ({openCase.sourceNote[lang]}) · {openCase.date}<br />
                <a href={openCase.link} target="_blank" rel="noreferrer">{t.readSource} →</a>
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
