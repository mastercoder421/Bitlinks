'use client';

import { useState } from "react";
import Link from "next/link";

const Shorten = () => {
  const [url, seturl] = useState("");
  const [shorturl, setshorturl] = useState("");
  const [generated, setgenerated] = useState("");
  const [status, setStatus] = useState({ type: "", message: "" });
  const [isLoading, setIsLoading] = useState(false);

  const generate = async (event) => {
    event.preventDefault();
    setStatus({ type: "", message: "" });

    const trimmedUrl = url.trim();
    const trimmedShort = shorturl.trim();

    if (!trimmedUrl || !trimmedShort) {
      setStatus({
        type: "error",
        message: "Please enter both a URL and your preferred short alias.",
      });
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          url: trimmedUrl,
          shorturl: trimmedShort,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        setStatus({
          type: "error",
          message: result.message || "Could not generate short URL.",
        });
        return;
      }

      const savedAlias = result.shorturl || trimmedShort;
      setgenerated(`${window.location.origin}/${savedAlias}`);
      seturl("");
      setshorturl("");
      setStatus({
        type: "success",
        message: result.message || "URL generated successfully!",
      });
    } catch (error) {
      console.error(error);
      setStatus({
        type: "error",
        message: "Network error while generating your short URL. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form
      onSubmit={generate}
      className="gap-4 mt-10 mx-[10vw] md:mx-[30vw] p-5 py-10 rounded-lg flex flex-col justify-center bg-purple-100"
    >
      <div className="font-bold">Generate your short URLs</div>
      <div className="flex flex-col gap-2">
        <input
          value={url}
          onChange={(e) => seturl(e.target.value)}
          className="bg-white rounded-sm text-sm py-1.5 px-2"
          type="text"
          placeholder="Enter your url"
          aria-label="Destination URL"
        />
        <input
          value={shorturl}
          onChange={(e) => setshorturl(e.target.value)}
          className="bg-white rounded-sm text-sm py-1.5 px-2"
          type="text"
          placeholder="Enter your prefered short url text"
          aria-label="Preferred short URL alias"
        />
      </div>
      <button
        type="submit"
        disabled={isLoading}
        className="cursor-pointer bg-purple-500 text-white font-bold rounded-lg py-1.5 hover:bg-purple-600 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {isLoading ? "Generating..." : "Generate"}
      </button>

      {status.message && (
        <p
          role="status"
          aria-live="polite"
          className={`text-sm rounded-sm px-3 py-2 ${
            status.type === "error"
              ? "bg-red-50 text-red-700 border border-red-200"
              : "bg-white text-purple-900 border border-purple-300"
          }`}
        >
          {status.message}
        </p>
      )}

      {generated && (
        <code className="break-all text-sm">
          Your Link:{" "}
          <Link
            target="_blank"
            rel="noopener noreferrer"
            href={generated}
            className="text-purple-700 underline font-semibold"
          >
            {generated}
          </Link>
        </code>
      )}
    </form>
  );
};

export default Shorten;
