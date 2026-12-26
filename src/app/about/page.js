import Link from "next/link";

export const metadata = {
  title: "About - Bitlinks",
  description: "Learn more about Bitlinks, a straightforward URL shortener built with Next.js and MongoDB.",
};

const highlights = [
  {
    title: "Simple & Fast",
    description:
      "No clutter, sign-ups, or extra steps. Paste a link, pick a short name, and generate your URL in seconds.",
  },
  {
    title: "Custom Aliases",
    description:
      "Choose memorable short text for every link. Bitlinks checks MongoDB to make sure your alias is unique.",
  },
  {
    title: "Direct Redirects",
    description:
      "Every short link resolves directly through a dynamic Next.js route straight to your destination URL.",
  },
];

const steps = [
  {
    step: "1",
    title: "Enter your long URL",
    description: "Go to the Shorten page and paste the destination web address.",
  },
  {
    step: "2",
    title: "Choose a short alias",
    description: "Type the custom text you want at the end of your Bitlinks URL.",
  },
  {
    step: "3",
    title: "Share anywhere",
    description: "Copy your generated link and share it—visitors are redirected automatically.",
  },
];

const stack = ["Next.js 16", "React 19", "Tailwind CSS 4", "MongoDB"];

export default function About() {
  return (
    <main className="flex-1 flex flex-col">
      {/* Hero section matching Home page */}
      <section className="bg-purple-200 px-5 py-14 text-center flex flex-col items-center gap-4">
        <h1 className="text-2xl md:text-4xl font-bold text-gray-900">
          About BitLinks
        </h1>
        <p className="text-sm md:text-lg text-gray-800 max-w-2xl">
          We are the most straightforward URL shortener in the world—built to
          turn long, messy web addresses into clean, shareable links.
        </p>
        <div className="flex gap-4 pt-2">
          <Link
            href="/shorten"
            className="bg-purple-500 hover:bg-purple-600 rounded-lg px-4 py-2 text-sm font-bold text-white transition-colors"
          >
            Try Now
          </Link>
          <Link
            href="/contact"
            className="bg-purple-800 hover:bg-purple-900 rounded-lg px-4 py-2 text-sm font-bold text-white transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </section>

      {/* Content cards matching Shorten page */}
      <section className="max-w-5xl w-full mx-auto px-5 py-12 flex flex-col gap-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {highlights.map((item) => (
            <div
              key={item.title}
              className="bg-purple-100 rounded-lg p-6 flex flex-col gap-2"
            >
              <h2 className="font-bold text-lg text-gray-900">{item.title}</h2>
              <p className="text-sm text-gray-700 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-purple-100 rounded-lg p-6 md:p-8 flex flex-col gap-6">
          <h2 className="font-bold text-xl text-gray-900 text-center">
            How It Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {steps.map((item) => (
              <div key={item.step} className="flex flex-col items-center text-center gap-2">
                <span className="w-8 h-8 rounded-full bg-purple-500 text-white font-bold text-sm flex items-center justify-center">
                  {item.step}
                </span>
                <h3 className="font-bold text-gray-900">{item.title}</h3>
                <p className="text-sm text-gray-700">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-purple-100 rounded-lg p-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-col gap-2 text-center md:text-left">
            <h2 className="font-bold text-lg text-gray-900">Built With</h2>
            <div className="flex flex-wrap justify-center md:justify-start gap-2">
              {stack.map((tech) => (
                <span
                  key={tech}
                  className="bg-white text-purple-800 text-xs font-bold px-3 py-1 rounded-full"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <Link
            href="/shorten"
            className="bg-purple-500 hover:bg-purple-600 rounded-lg px-5 py-2 text-sm font-bold text-white transition-colors shrink-0"
          >
            Shorten a URL
          </Link>
        </div>
      </section>
    </main>
  );
}
