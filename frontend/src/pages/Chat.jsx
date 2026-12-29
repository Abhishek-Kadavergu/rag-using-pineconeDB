
import { useState } from "react";
import { Send, Bot, User, Sparkles, Loader2 } from "lucide-react";
import { sendMessage } from "../services/api";

export default function Chat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSend = async () => {
    const query = input.trim();

    if (!query || loading) return;

    setInput("");
    setError("");

    setMessages((prev) => [
      ...prev,
      { role: "user", content: query },
    ]);

    setLoading(true);

    try {
      const data = await sendMessage(query);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.answer,
        },
      ]);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-64px)] max-w-5xl mx-auto">

      <header className="mb-6">
        <div className="flex items-center gap-2">
          <Sparkles className="text-blue-600" size={22} />
          <h1 className="text-2xl font-bold">
            Chat with your documents
          </h1>
        </div>
        <p className="text-gray-500 mt-1">
          Ask questions about your uploaded documents.
        </p>
      </header>

      <div className="flex-1 overflow-y-auto space-y-6 py-4">

        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-center">
            <div className="bg-blue-100 p-5 rounded-2xl mb-4">
              <Bot size={40} className="text-blue-600" />
            </div>
            <h2 className="text-xl font-semibold">
              What would you like to know?
            </h2>
            <p className="text-gray-500 mt-2">
              Your documents are ready to answer questions.
            </p>
          </div>
        )}

        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex gap-3 ${
              message.role === "user"
                ? "justify-end"
                : "justify-start"
            }`}
          >
            {message.role === "assistant" && (
              <div className="bg-blue-100 p-2 rounded-full h-fit">
                <Bot size={20} className="text-blue-600" />
              </div>
            )}

            <div
              className={`max-w-[75%] p-4 rounded-2xl whitespace-pre-wrap ${
                message.role === "user"
                  ? "bg-blue-600 text-white"
                  : "bg-white border text-gray-800"
              }`}
            >
              {message.content}
            </div>

            {message.role === "user" && (
              <div className="bg-gray-200 p-2 rounded-full h-fit">
                <User size={20} />
              </div>
            )}
          </div>
        ))}

        {loading && (
          <div className="flex items-center gap-3 text-gray-500">
            <div className="bg-blue-100 p-2 rounded-full">
              <Bot size={20} className="text-blue-600" />
            </div>
            <Loader2 size={18} className="animate-spin" />
            <span>Thinking...</span>
          </div>
        )}

        {error && (
          <p className="text-red-500 text-sm text-center">{error}</p>
        )}
      </div>

      <div className="bg-white border rounded-2xl p-3 shadow-sm">
        <div className="flex items-center gap-3">
          <input
            type="text"
            value={input}
            disabled={loading}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSend();
            }}
            placeholder="Ask a question about your documents..."
            className="flex-1 outline-none px-3 py-2"
          />

          <button
            onClick={handleSend}
            disabled={!input.trim() || loading}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white p-3 rounded-xl transition"
          >
            <Send size={19} />
          </button>
        </div>

        <p className="text-xs text-gray-400 text-center mt-2">
          AI-generated responses may contain inaccuracies.
        </p>
      </div>
    </div>
  );
}
