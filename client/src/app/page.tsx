import React from "react";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-blue-50 to-indigo-100 px-4">
      <div className="max-w-2xl w-full text-center py-20">
        <h1 className="text-5xl font-extrabold text-gray-900 mb-6">
          Create & Share Polls Instantly
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Gather opinions, make decisions, and have fun! Launch your poll in seconds and watch the votes roll in.
        </p>
        <Link
          href="/home"
          className="inline-block px-8 py-4 bg-indigo-600 text-white rounded-full font-semibold text-lg hover:bg-indigo-700 transition"
        >
          Create a Poll
        </Link>
        <div className="mt-16 flex flex-col gap-6 md:flex-row md:justify-center">
          <FeatureCard
            title="Easy to Use"
            description="Simple, straightforward interface for any device."
          />
          <FeatureCard
            title="Realtime Results"
            description="Watch votes update live as soon as they come in."
          />
          <FeatureCard
            title="Share Anywhere"
            description="Share your polls with a link – no sign-up required."
          />
        </div>
      </div>
    </main>
  );
}

function FeatureCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 flex-1 min-w-[220px]">
      <h2 className="text-xl font-bold text-indigo-700 mb-2">{title}</h2>
      <p className="text-gray-500">{description}</p>
    </div>
  );
}
