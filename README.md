# Leadoryn website starter

A responsive, single-page B2B lead-generation website with a procedural animated 3D-style globe, services, pricing, workflow, FAQ, sample request, contact form and WhatsApp CTA.

## Run locally
Open `index.html` in a modern browser, or run a local static server:
`python -m http.server 8000`
Then visit `http://localhost:8000`.

## Before publishing
1. Confirm the legal business name and whether Leadoryn is a brand or registered entity.
2. Replace the temporary privacy/terms notices with reviewed policies.
3. Confirm exact deliverables, definition of "verified", geographic coverage, turnaround, revision/refund terms and taxes for each package.
4. Add official UPI ID / bank account payment instructions. Do not publish bank details until verified.
5. Configure a backend (e.g. Supabase + server-side functions) for secure customer accounts, admin dashboard, lead downloads, CRM integration, live chat and automated email. Those functions are not active in this static starter.
6. Connect a payment provider if you want automated checkout. UPI/bank transfer is currently enquiry-led; no payment is collected by this demo.
7. Configure domain, hosting, SSL, analytics and search-console ownership.

## Current form behaviour
The sample and contact forms open the visitor's default email application with a prefilled email to `amanpandeyofficial0@gmail.com`. They do not store submissions in a database. The WhatsApp button opens a chat to `+91 9005001169`.

## Suggested production stack
Next.js, TypeScript, Tailwind CSS, React Three Fiber/Three.js, Supabase (Auth + Postgres + Storage), Razorpay or another approved payment provider, transactional email provider, CRM API integration and Vercel hosting.

Never promise that every record is guaranteed to convert. Define lawful sourcing, consent/legitimate basis, suppression handling and permitted outreach for each target market.
