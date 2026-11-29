# CodeFolio — Developer Portfolio Builder

CodeFolio is a full-stack portfolio builder built with React, Vite, Tailwind CSS, Node.js, Express and MongoDB. Users can register, manage their account, create a public developer profile, upload a profile image and PDF resume, add categorized skills and projects, select a portfolio template, and share a public page at `/<username>`.

## Features

- JWT-based registration and login.
- Account profile and separate public Portfolio Profile.
- Profile image and PDF resume uploads.
- Project and categorized skill management.
- Two public templates: Minimalist and Cyberpunk.
- Public portfolio routing by username.
- Portfolio contact form and CodeFolio support contact form using Nodemailer.
- Shared, responsive CodeFolio-branded HTML email layout for contact notifications and password-reset emails.
- Dynamic public portfolio SEO metadata, Open Graph/Twitter metadata, sitemap and robots.txt.
- Light/dark dashboard theme support.

## Project structure

```text
Codefolio/
├── client/                       # React + Vite frontend
│   ├── src/pages/                # Dashboard, profiles, projects, skills, etc.
│   ├── src/templates/            # Minimalist and Cyberpunk templates
│   ├── src/components/            # Shared UI components
│   ├── src/config/api.js          # Backend API origin
│   └── .env.example
├── server/                       # Express + MongoDB backend
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── utils/                    # Shared email renderer and mailer
│   └── .env.example
├── SYSTEM-DESIGN-NOTE.md
├── SUBMISSION-CHECKLIST.md
└── README.md
```

## Requirements

- Node.js 20.19+ (Node.js 22 LTS recommended)
- npm
- MongoDB local service or MongoDB Atlas database
- Gmail App Password for password-reset and contact email delivery

## Run locally

### 1. Configure and start the backend

```bash
cd server
```

Copy `.env.example` to `.env` and enter your own values. Do not commit or share `.env`.

Required values:

- `MONGODB_URI`: MongoDB connection string.
- `JWT_SECRET`: long, random secret used to sign authentication tokens.
- `EMAIL_USER`: Gmail address used as the sender.
- `EMAIL_PASS`: Gmail App Password.
- `CLIENT_URL`: frontend origin allowed by CORS.
- `SITE_URL`: public application origin used for SEO and sitemap URLs.
- `CLIENT_DIST_PATH`: built frontend path when Express serves the frontend.

Install and start:

```bash
npm install
npm run dev
```

The backend runs on `http://localhost:5000` by default. Check `http://localhost:5000/api/health`.

### 2. Configure and start the frontend

Open a second terminal:

```bash
cd client
```

Copy `.env.example` to `.env`. The default API origin points to the local backend.

Install and start:

```bash
npm install
npm run dev
```

Open the Vite URL shown in the terminal, normally `http://localhost:5173`.

### 3. First use

1. Register a CodeFolio account.
2. Sign in and complete **Portfolio Profile** (public name, professional title, profile image, bio, location, contact email, social links and resume).
3. Add categorized skills under Frontend, Backend, DevOps or Other.
4. Add projects from the Projects page.
5. Choose Minimalist or Cyberpunk in Templates.
6. Open `http://localhost:5173/<your-username>` to view the public portfolio.

## Production deployment

### Option A — Express serves the frontend and API from one deployment

1. Configure the production backend `.env` with MongoDB Atlas, a strong `JWT_SECRET`, Gmail App Password, the public site URL and the frontend origin.
2. In `client`, set `VITE_API_URL` to an empty value so browser requests use the same origin, and set `VITE_SITE_URL` to the public HTTPS site URL.
3. Build the frontend:

   ```bash
   cd client
   npm ci
   npm run build
   ```

4. Install backend dependencies and start Express:

   ```bash
   cd ../server
   npm ci
   npm start
   ```

5. Keep `CLIENT_DIST_PATH=../client/dist` unless your hosting layout requires another path.
6. Configure the host to use the backend start command and expose the configured `PORT`.

### Option B — Frontend and backend are hosted separately

1. Build/deploy the client with `VITE_API_URL` set to the backend's public origin (without `/api`) and `VITE_SITE_URL` set to the frontend's public HTTPS URL.
2. Set backend `CLIENT_URL` to the exact frontend origin and `SITE_URL` to the public frontend URL.
3. Set backend `CLIENT_DIST_PATH` to a non-existent/unused build path if the backend host does not contain the frontend build.
4. Configure MongoDB and email credentials in the backend host's environment settings.

### Important deployment notes

- Never deploy actual `.env` files. Configure secrets in the hosting provider's environment-variable settings.
- The current profile-image and resume upload middleware stores files on the backend filesystem under `server/uploads`. Use a persistent disk/volume or external object storage in production; many application hosts use ephemeral filesystems.
- Keep HTTPS enabled in production.
- Configure CORS to allow only the deployed frontend origin(s).
- Verify Gmail App Password and email delivery after deployment.
- The ZIP does not include `node_modules`; run `npm ci` in both `client` and `server`.

## Data model overview

- **User:** authentication identity, username and selected template.
- **Profile:** legacy/account profile data retained for backward compatibility.
- **PortfolioProfile:** public name, title, image path, bio, location, contact email, social links and resume path.
- **Skill:** user-owned skills grouped by Frontend, Backend, DevOps or Other.
- **Project:** user-owned project title, description, tech stack, repository/live links and screenshot.

## Known scope limitations

- Custom domain mapping and Pro subscription/payment integration are not implemented.
- Production deployment, hosting accounts, domain, database credentials and email credentials must be supplied by the project owner.
- Showcase profiles and live application URLs must be created after deployment.

See [SYSTEM-DESIGN-NOTE.md](./SYSTEM-DESIGN-NOTE.md) and [SUBMISSION-CHECKLIST.md](./SUBMISSION-CHECKLIST.md) for submission support.
