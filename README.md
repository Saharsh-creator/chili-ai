# Chili AI

A Next.js AI chat starter with a glossy dark Liquid Glass interface and Study Mode.

## Deploy
1. Upload this project folder to a GitHub repository.
2. Import the repository into Vercel.
3. In Vercel Project Settings > Environment Variables, add `AI_GATEWAY_API_KEY`.
4. Create an AI Gateway key in your Vercel account and check current model availability and pricing.
5. Redeploy after adding the environment variable.

The app uses `google/gemini-2.5-flash` through the Vercel AI Gateway. Model availability and free quotas can change. Do not assume inference is unlimited or free.

## Local development
Requires Node.js 22 or later.
- `npm install`
- Copy `.env.example` to `.env.local` and add your key.
- `npm run dev`

Chat history is stored locally in the browser. Do not upload confidential student records or sensitive information. Public deployment should add authentication, rate limits, and abuse protection before broad use.
