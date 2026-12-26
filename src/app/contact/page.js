import Link from "next/link";
import ContactForm from "../components/ContactForm";

export const metadata = {
  title: "Contact Us - Bitlinks",
  description: "Get in touch with the Bitlinks team for questions, feedback, or support.",
};

const infoCards = [
  {
    title: "Feedback & Suggestions",
    description:
      "Have an idea to make BitLinks simpler or faster? Send us a quick note using the form.",
  },
  {
    title: "Report a Broken Link",
    description:
      "If a short alias isn't redirecting properly, share the alias and we'll look into it.",
  },
  {
    title: "Quick Start",
    description: "Just looking to create a short link right now?",
    actionLabel: "Go to Shorten",
    actionHref: "/shorten",
  },
];

export default function Contact() {
  return (
    <main className="flex-1 flex flex-col">
      {/* Hero section matching Home page */}
      <section className="bg-purple-200 px-5 py-14 text-center flex flex-col items-center gap-4">
        <h1 className="text-2xl md:text-4xl font-bold text-gray-900">
          Contact Us
        </h1>
        <p className="text-sm md:text-lg text-gray-800 max-w-2xl">
          Have a question, idea, or issue with a short link? Reach out and let us
          know how we can help.
        </p>
      </section>

      {/* Main layout matching Shorten page card aesthetic */}
      <section className="max-w-5xl w-full mx-auto px-5 py-12 grid grid-cols-1 md:grid-cols-5 gap-6 items-start">
        <div className="md:col-span-2 flex flex-col gap-5">
          {infoCards.map((card) => (
            <div
              key={card.title}
              className="bg-purple-100 rounded-lg p-6 flex flex-col gap-2"
            >
              <h2 className="font-bold text-lg text-gray-900">{card.title}</h2>
              <p className="text-sm text-gray-700 leading-relaxed">
                {card.description}
              </p>
              {card.actionHref && (
                <div className="pt-2">
                  <Link
                    href={card.actionHref}
                    className="inline-block bg-purple-500 hover:bg-purple-600 rounded-lg px-4 py-2 text-sm font-bold text-white transition-colors"
                  >
                    {card.actionLabel}
                  </Link>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="md:col-span-3">
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
