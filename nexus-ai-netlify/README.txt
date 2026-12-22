NEXUS AI — NETLIFY WEBSITE
==========================

Included:
- Responsive AI chat website
- New chat button and prompt suggestions
- Conversation context (last 24 messages)
- Netlify serverless function that calls Groq
- API key stays on the server; it is not placed in browser JavaScript

REQUIREMENTS
1. A Groq API key. Create/manage one at https://console.groq.com/keys
2. A Netlify site deployed from this project.
3. Add the environment variable GROQ_API_KEY in Netlify.

DEPLOY (RECOMMENDED: GIT)
1. Extract this ZIP.
2. Put the extracted files in a new GitHub repository.
3. In Netlify, choose Add new site > Import an existing project.
4. Connect the repository. Build command can be left blank; publish directory is ".".
5. After deployment, open Site configuration > Environment variables.
6. Add GROQ_API_KEY and paste your Groq API key as its value.
7. Trigger a new deploy (Deploys > Trigger deploy > Deploy site).
8. Open your Netlify URL and send a test message.

DEPLOY WITH NETLIFY CLI
1. Install Node.js, then run: npm install -g netlify-cli
2. Open a terminal in the extracted project folder.
3. Run: netlify login
4. Run: netlify init
5. Add the key: netlify env:set GROQ_API_KEY
   Paste the key when prompted.
6. Deploy: netlify deploy --prod

IMPORTANT
- Do NOT put your Groq key in index.html, app.js, or any other public file.
- Drag-and-drop Netlify Drop is for static files and may not deploy the serverless
  function. Use Git import or Netlify CLI so /.netlify/functions/chat is deployed.
- This project uses Groq's llama-3.3-70b-versatile model. Provider availability,
  limits, and pricing are controlled by Groq and may change.
- The website needs internet access. It does not run an AI model locally on the Pi.
- For a public website, consider adding rate limiting or user authentication to
  prevent others from consuming your API quota.
