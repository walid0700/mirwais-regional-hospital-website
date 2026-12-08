# Mirwais Regional Hospital Website

A multilingual public website and administrator dashboard for Mirwais Regional Hospital, Kandahar.

## Included
- Public website: Pashto, Dari and English
- Services and department sections
- Live news and achievements from Supabase
- Admin login and content management
- Image upload for news and achievements
- Static hosting-ready for Cloudflare Pages

## Important before publishing
This project contains editable starter text and placeholder contact details. Verify every hospital fact, phone number, email address, logo and photograph with hospital management before making the website public. Do not publish patient names, medical records, identifiable patient photos, or other confidential information without appropriate authorization and consent.

## Part A — Create the free database
1. Create a project at https://supabase.com/ (the free plan is sufficient to start).
2. Open the project dashboard, then SQL Editor.
3. Open `supabase_setup.sql`, copy all its contents, paste into SQL Editor and run it.
4. Go to Project Settings > API. Copy the Project URL and the `anon` / publishable public key.
5. Open `config.js` and replace:
   - `YOUR_SUPABASE_PROJECT_URL` with the Project URL
   - `YOUR_SUPABASE_ANON_PUBLIC_KEY` with the anon/publishable key
   Never put a Supabase `service_role` secret key in this website.

## Part B — Create the first administrator
1. In Supabase, open Authentication > Users.
2. Add a user with the official hospital administrator email and a strong unique password.
3. Copy the user's UUID.
4. In SQL Editor, run the following after replacing the UUID:
   `insert into public.admin_users (user_id) values ('PASTE-AUTH-USER-UUID-HERE');`
5. Open `admin.html` on the deployed website and sign in with that account.
6. Do not share the admin password. Add only trusted staff as administrators.

## Part C — Publish free with Cloudflare Pages
Recommended: connect a private GitHub repository to Cloudflare Pages.
1. Create an account at https://github.com/ and a private repository for this project.
2. Upload the project files and folders to the repository root.
3. Create a Cloudflare account at https://dash.cloudflare.com/.
4. Go to Workers & Pages > Create > Pages > Connect to Git.
5. Select the repository. Framework preset: `None`; Build command: leave empty; Build output directory: `/`.
6. Deploy. Cloudflare provides a free `*.pages.dev` website address.
7. Test the public website and `/admin.html`.

Alternative: use Cloudflare Pages Direct Upload if you prefer not to connect Git, but Git integration makes future updates easier.

## Part D — Edit hospital details
- Edit the starter text in `app.js` (the `translations` and `content` objects).
- Replace the phone and email placeholders in `index.html`.
- Replace the abstract hospital artwork with an approved hospital logo/photo if available.
- The language selector is at the top of the public website.
- Admin users can publish and edit news/achievements after Supabase is configured.

## Security and operations
- Keep the Supabase anon/publishable key in `config.js`; it is designed for browser use. Database Row Level Security policies protect unpublished posts and admin actions.
- Never expose the Supabase service-role key.
- Enable email/password authentication only for authorized administrators. Disable public sign-ups after creating the approved admin accounts (Supabase Authentication settings).
- Use strong passwords and enable MFA if available.
- Use only approved, non-sensitive photos. Never upload patient files or confidential clinical information.
- Free service quotas and terms can change; monitor Supabase and Cloudflare usage.
- This starter is a public information website, not a hospital information system, patient portal, appointment system or medical-record platform.

## Local preview
Because the website uses JavaScript modules, preview it with a local static server rather than opening `index.html` directly. If Python is installed, open a terminal in this folder and run:
`python -m http.server 8000`
Then visit `http://localhost:8000`.
