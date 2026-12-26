# BitLinks

A simple, straightforward URL shortener built with **Next.js (App Router)**, **Tailwind CSS**, and **MongoDB**.

## Screenshots

### Home Page
![BitLinks Home Page](docs/screenshots/home.png)

### Shorten URL Page
![BitLinks URL Shortener](docs/screenshots/shorten.png)

### About Page
![BitLinks About Page](docs/screenshots/about.png)

### Contact Page
![BitLinks Contact Page](docs/screenshots/contact.png)

### Mobile View
| Home | Navigation Menu |
| :---: | :---: |
| <img src="docs/screenshots/mobile-home.png" alt="BitLinks Mobile Home" width="280" /> | <img src="docs/screenshots/mobile-menu.png" alt="BitLinks Mobile Menu" width="280" /> |

## Features

- **Custom Short URLs** — Choose your preferred short alias for any URL.
- **Duplicate Check** — Prevents overwriting an existing short alias in MongoDB.
- **Instant Redirects** — Dynamic `GET /[shorturl]` route looks up the alias in MongoDB and redirects to the target URL (falls back to `/` if not found).
- **Responsive Design** — Works on desktop and mobile with a slide-out navigation drawer.

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router, Turbopack, React Compiler)
- **UI:** [React 19](https://react.dev/), [Tailwind CSS 4](https://tailwindcss.com/), `next/font` (Geist)
- **Database:** [MongoDB](https://www.mongodb.com/) (`mongodb` Node.js driver v8)

## Project Structure

```text
url_shortener/
├── docs/
│   └── screenshots/        # README preview screenshots
├── lib/
│   └── mongodb.js          # Shared MongoDB client connection
├── public/
│   └── office.png          # Hero illustration on the home page
└── src/
    └── app/
        ├── [shorturl]/
        │   └── route.js    # GET redirect handler for short URLs
        ├── about/
        │   └── page.js     # About page
        ├── api/
        │   └── generate/
        │       └── route.js # POST endpoint to save a new short URL
        ├── components/
        │   ├── ContactForm.jsx # Client-side validated contact form
        │   └── Navbar.jsx  # Sticky responsive navbar with mobile drawer
        ├── contact/
        │   └── page.js     # Contact page
        ├── shorten/
        │   └── page.js     # Form page to generate short URLs
        ├── globals.css
        ├── layout.js
        └── page.js         # Landing page
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/mastercoder421/Bitlinks.git
cd Bitlinks
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root:

```env
MONGODB_URI=your_mongodb_connection_string
NEXT_PUBLIC_URI=http://localhost:3000
```

| Variable | Description |
| :--- | :--- |
| `MONGODB_URI` | MongoDB connection URI. Data is stored in the `bitlinks` database under the `url` collection. |
| `NEXT_PUBLIC_URI` | Public base URL used by the `/shorten` page when calling the API and displaying the generated link. |

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Build the app for production |
| `npm run start` | Run the production server |
| `npm run lint` | Run ESLint |

## API Reference

### `POST /api/generate`

Creates a new short URL mapping in MongoDB (`bitlinks.url`).

**Request body:**

```json
{
  "url": "https://example.com/some/very/long/path",
  "shorturl": "my-link"
}
```

**Success response:**

```json
{
  "success": true,
  "error": false,
  "message": "URL generated successfully!"
}
```

**Duplicate alias response:**

```json
{
  "success": false,
  "error": true,
  "message": "URL already exists!"
}
```

### `GET /[shorturl]`

Looks up `shorturl` in MongoDB:
- If found, redirects to the stored `url`.
- If not found, redirects to `/`.

## Notes

- The Contact form uses client-side validation and confirmation only; it is not yet connected to a backend email service.
- The **Github** buttons link to `/github`, which does not yet have a dedicated page and falls through to the `[shorturl]` redirect route.
