# দৈনিক সত্য তথ্য

বাংলা অনলাইন নিউজ পোর্টাল, Cloudflare Workers + D1 অটোমেশন ব্যাকএন্ডসহ।

## লোকাল ডেভেলপমেন্ট

```sh
npm install
npm run build
npm run db:migrate:local
npm run dev:worker
```

Vite-only preview (`npm run dev`) API চালায় না; সেখানে নমুনা সংবাদ ও
“অটোমেশন API সংযুক্ত নয়” বার্তা দেখা যাবে।

## Cloudflare সেটআপ

1. `npx wrangler login` দিয়ে Cloudflare-এ লগইন করুন।
2. `npx wrangler d1 create daily-satya` চালান এবং পাওয়া database ID-টি
   `wrangler.jsonc`-এ `d1_databases[0].database_id`-তে বসান।
3. `openssl rand -base64 32` দিয়ে একটি random admin token বানিয়ে
   `npx wrangler secret put ADMIN_TOKEN`-এ দিন। এরপর
   `npx wrangler secret put GEMINI_API_KEY` চালিয়ে গোপন মান যোগ করুন।
   Gemini key ব্রাউজার বা GitHub-এ রাখবেন না।
4. LiveKit Cloud বা self-hosted LiveKit সেটআপ করে `LIVEKIT_URL` (secure
   `wss://` URL), `LIVEKIT_API_KEY` এবং `LIVEKIT_API_SECRET` Worker secrets
   হিসেবে যোগ করুন। API secret কখনো ব্রাউজার বা GitHub-এ রাখবেন না।
5. `npm run db:migrate:remote` চালিয়ে সব ডেটাবেস টেবিল তৈরি করুন, তারপর
   `npm run deploy` চালান। এরপর Cloudflare Workers-এর Custom Domains থেকে
   `dailysatyatathya.com` সংযুক্ত করুন।

## নিউজ অটোমেশন

- প্রতি ১০ মিনিটে সর্বোচ্চ ২৫টি সক্রিয় HTTPS `.gov.bd` RSS/Atom ফিড পরীক্ষা হয়।
- নতুন ফিড আইটেম থেকে Gemini শিরোনাম ও সংক্ষিপ্ত সারাংশ বানায়; তথ্য উদ্ভাবন
  না করতে নির্দেশ দেওয়া হয়, আর মূল উৎসের নাম ও URL সংরক্ষিত থাকে।
- প্রতি ঘণ্টায় ৪০ মিনিটের বুলেটিন এবং প্রতি ২ ঘণ্টায় ১০ মিনিটের বিশেষ
  প্রতিবেদনের স্ক্রিপ্ট তৈরি হয়। অ্যাডমিন প্যানেলের **AI অটোমেশন** থেকে
  সরকারি ফিড যোগ, তাৎক্ষণিক আপডেট ও রান লগ দেখা যায়।

## লাইভ টক শো

- অ্যাডমিন প্যানেলের **লাইভ টক শো** থেকে রুম খুলে অতিথির আমন্ত্রণ কোড তৈরি
  করুন। অতিথি সাইটের **টক শোতে যোগ দিন** অপশনে কোড দিয়ে যুক্ত হতে পারবেন;
  হোমপেজের স্টুডিওতে দর্শকরা সক্রিয় সম্প্রচার দেখতে পারবেন।
- সম্প্রচারকারীর ও অতিথির ব্রাউজারে ক্যামেরা/মাইক্রোফোন অনুমতি লাগবে।
  লাইভKit credentials ও D1 migration না থাকলে লাইভ API কাজ করবে না।
- LiveKit-এর বিনামূল্যের পরিকল্পনা, সীমা বা মূল্য সময়ের সঙ্গে বদলাতে পারে;
  ব্যবহারের আগে সরবরাহকারীর শর্ত যাচাই করুন।

## এখনো প্রয়োজন

AI উপস্থাপকের ভিডিও/ভয়েস, বিজ্ঞাপন/মিডিয়া আপলোড ও অন্যান্য অ্যাডমিন
সম্পাদনার জন্য আলাদা সেবা ও নিরাপদ মিডিয়া স্টোরেজ যুক্ত করতে হবে।
