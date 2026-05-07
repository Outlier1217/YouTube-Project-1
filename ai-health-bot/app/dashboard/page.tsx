"use client";

import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  
  // State for our chat messages
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Hello! I am your AI Health Assistant. How can I help you today?" }
  ]);

  // Protect the route: If not logged in, send to login page
  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  if (status === "loading") {
    return <div className="flex min-h-screen items-center justify-center font-bold text-xl text-blue-600">Loading your dashboard...</div>;
  }

  if (!session) return null; // Prevents flashing while redirecting

  // Handle sending a message
  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    // Add user message to screen
    setMessages((prev) => [...prev, { role: "user", content: query }]);
    setQuery("");

    // Temporary alert until we connect Groq!
    setTimeout(() => {
      alert("Message ready! Next step is to send this to the Groq LLM API.");
    }, 500);
  };

  return (
    <div className="flex h-screen flex-col bg-gray-50">
      {/* Navbar */}
      <header className="flex items-center justify-between bg-white px-6 py-4 shadow-sm">
        <h1 className="text-xl font-bold text-gray-800">AI Health Dashboard</h1>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-600">
            Welcome, <strong className="text-blue-600">{session.user?.name || session.user?.email}</strong>
          </span>
          <button 
            onClick={() => signOut({ callbackUrl: "/login" })}
            className="rounded bg-red-100 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-200"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Chat Area */}
      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col p-4">
        <div className="mb-4 flex-1 overflow-y-auto rounded-lg bg-white p-6 shadow-sm">
          <div className="space-y-4">
            {messages.map((msg, index) => (
              <div key={index} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[75%] rounded-lg p-4 ${msg.role === "user" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-800"}`}>
                  {msg.content}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Input Form */}
        <form onSubmit={handleSendMessage} className="flex gap-2">
          <input
            type="text"
            placeholder="Describe your health query..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 rounded-lg border border-gray-300 px-4 py-3 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
          <button 
            type="submit" 
            className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
          >
            Send
          </button>
        </form>
      </main>
    </div>
  );
}