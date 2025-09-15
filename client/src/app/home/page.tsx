"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { fetchPolls } from "@/lib/polls";

export default function MyPollsPage() {
  const [polls, setPolls] = useState<any[]>([]);

  useEffect(() => {
    async function getPolls() {
      try {
        const data = await fetchPolls();
        setPolls(data || []);
      } catch (error) {
        console.error("Error fetching polls:", error);
      }
    }
    getPolls();
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 px-5 py-10">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-indigo-800">My Polls</h1>
          <Link
            href="/create"
            className="px-6 py-2 bg-indigo-600 text-white rounded-full font-semibold text-lg hover:bg-indigo-700 transition"
          >
            + Create New Poll
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {polls.length === 0 ? (
            <div className="col-span-2 text-center text-gray-500">
              You have not created any polls yet.
            </div>
          ) : (
            polls.map((poll) => (
              <div
                key={poll._id}
                className="bg-white rounded-xl shadow-md p-6 flex flex-col justify-between"
              >
                <div>
                  <h2 className="text-2xl font-semibold text-indigo-700 mb-2">
                    {poll.question}
                  </h2>
                  <div className="mb-4">
                    {poll.options.map((opt: any) => (
                      <div
                        key={opt._id}
                        className="flex items-center border-b last:border-b-0 py-1"
                      >
                        <span className="font-medium flex-1 text-gray-600">{opt.option}</span>
                        <span className="ml-2 bg-indigo-100 text-indigo-800 px-2 py-1 rounded text-xs">
                          {opt.votes} votes
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="text-xs text-gray-400 mt-2">
                    Created {new Date(poll.createdAt).toLocaleString()}
                  </div>
                </div>
                <div className="flex gap-4 mt-4">
                  <Link
                    href={`/polls/${poll._id}`}
                    className="px-4 py-2 bg-indigo-500 text-white rounded-md font-medium hover:bg-indigo-600 transition"
                  >
                    View
                  </Link>
                  <Link
                    href={`/polls/${poll._id}/edit`}
                    className="px-4 py-2 bg-yellow-400 text-white rounded-md font-medium hover:bg-yellow-500 transition"
                  >
                    Edit
                  </Link>
                  <button
                    className="px-4 py-2 bg-red-500 text-white rounded-md font-medium hover:bg-red-600 transition"
                    onClick={() => {
                      // Add your delete logic here!
                      alert(`Delete poll: ${poll.question}`);
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </main>
  );
}
