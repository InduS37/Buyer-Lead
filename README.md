Buyer Lead Intake App -Clone the Repo [https://github.com/InduS37/Buyer-Lead.git]

A simple Buyer Lead Intake web application to capture, list, and manage buyer leads. Built with Next.js, TypeScript, and Supabase.

Features

Add new buyer leads with details like full name, email, phone, city, property type, BHK, budget, purpose, timeline, source, notes, and tags.

View a list of all buyer leads.

Edit and delete existing leads.

CSV import/export of buyer data.

Ownership enforced: users can only edit/delete their own leads.

Supabase authentication enabled (email/password or magic link) — frontend login not implemented yet.

Tech Stack

Frontend: Next.js (App Router) + TypeScript

Database: Supabase (PostgreSQL)

Validation: Zod

Auth: Supabase (enabled, but no frontend login page implemented)

UI: Tailwind CSS (for styling forms and tables)

Folder Structure
app/
 ├─ buyers/
 │   ├─ new/           # Page for adding a new buyer
 │   └─ page.tsx       # Buyers list page
components/
 ├─ BuyerForm.tsx      # Form component for adding/editing buyer
 ├─ BuyerTable.tsx     # Table component for listing buyers
 └─ LogoutButton.tsx   # Optional logout button for future auth
lib/
 └─ supabaseClient.ts  # Supabase client initialization

Setup Instructions

Clone the repository

git clone https://github.com/InduS37/Buyer-Lead.git
cd Buyer-Lead


Install dependencies

npm install


Setup environment variables

Create a .env.local file in the root with:

NEXT_PUBLIC_SUPABASE_URL=<your-supabase-url>
NEXT_PUBLIC_SUPABASE_ANON_KEY=<your-supabase-anon-key>


Replace <your-supabase-url> and <your-supabase-anon-key> with your Supabase project details.

Run the development server

npm run dev


Open http://localhost:3000
 to view the app.

Supabase Setup

Enable email authentication in Supabase (Magic link or Email/Password).

Create a table buyers with the following columns:

Column	Type
id	UUID (Primary Key)
fullName	VARCHAR(80)
email	VARCHAR(255)
phone	VARCHAR(15)
city	ENUM(...)
propertyType	ENUM(...)
bhk	ENUM(...)
purpose	ENUM(...)
budgetMin	INT
budgetMax	INT
timeline	ENUM(...)
source	ENUM(...)
status	ENUM(...)
notes	TEXT
tags	TEXT[]
ownerId	UUID
updatedAt	TIMESTAMP

buyer_history table tracks changes (optional for now).

Usage

Go to /buyers/new to add a new lead.

Go to /buyers to view the list of buyers, edit, or delete.

CSV import/export is available from the list page.

Notes

Authentication is enabled in Supabase, but frontend login/signup is not implemented.

All users can read all buyers; editing/deleting is limited to ownerId.

This project is prepared for further enhancements like full authentication flow, role-based access, and UI improvements.

License

MIT License
