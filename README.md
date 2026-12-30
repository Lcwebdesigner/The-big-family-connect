# BIG FAMILY CONNECT

Public website, member registration, login, password reset, member account and official approval page. Savings deposits and online payments are not built.

## Setup
1. Supabase > SQL Editor: new project, run `supabase/schema.sql`. Already ran the old one? Run `supabase/update.sql` instead.
2. Supabase > Authentication > URL Configuration:
   - Site URL: `https://lcwebdesigner.github.io/The-big-family-connect/`
   - Redirect URLs: `https://lcwebdesigner.github.io/The-big-family-connect/**`
3. Email: set up custom SMTP (the built-in sender is very limited). Until then, turn off "Confirm email"; password reset needs SMTP.
4. GitHub > Settings > Pages > Source: GitHub Actions.
5. Make an official (create the user first):
   `insert into officials select id from auth.users where email = 'official@example.com';`

## Fees
The KSh 100 fee is paid by cash or bank. An official records the receipt number, then approves.

## Before real members
Leadership approves the privacy notice and adds contact details and the constitution.

## Website content
Run `supabase/content.sql` once. Officials then edit page text, news and stories from the Admin dashboard.
Visitors see changes at once. Search engines get them after the next build (daily, or push).

## Short address
Run the "Deploy to InfinityFree" workflow by hand once the FTP secrets are set.

## Photos, videos and events
Run `supabase/media.sql` after `content.sql`. Files up to 50 MB; use a YouTube link for longer videos.
