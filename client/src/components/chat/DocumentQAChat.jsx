import { useState } from "react";
import { Send, FileText, LoaderCircle, Bot, User } from "lucide-react";
import vectorApi from "../../api/vectorApi";

const DocumentQAChat = ({ datasetId }) => {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    const trimmedQuestion = question.trim();

    if (!trimmedQuestion || loading) return;

    const userMessage = {
      role: "user",
      content: trimmedQuestion
    };

    setMessages((previous) => [...previous, userMessage]);
    setQuestion("");
    setLoading(true);
    setError("");

    try {
      const response = await vectorApi.askDocumentQuestion(
        datasetId,
        trimmedQuestion
      );

      const answer =
        response.answer ||
        response.result?.answer ||
        response.result ||
        response.response ||
        response.message ||
        "I couldn't find an answer.";

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          content:
            typeof answer === "string"
              ? answer
              : JSON.stringify(answer, null, 2)
        }
      ]);
    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Failed to get an answer. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[500px] flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white">

      {/* Chat Header */}
      <div className="flex items-center gap-3 border-b border-gray-100 p-4 sm:p-5">
        <div className="rounded-xl bg-indigo-50 p-2.5">
          <FileText size={22} className="text-indigo-600" />
        </div>

        <div>
          <h2 className="font-semibold text-gray-900">
            Document Assistant
          </h2>
          <p className="text-xs text-gray-500">
            Ask questions about your uploaded PDF
          </p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 space-y-5 overflow-y-auto p-4 sm:p-6">
        {messages.length === 0 && (
          <div className="flex min-h-[300px] flex-col items-center justify-center text-center">
            <div className="rounded-2xl bg-indigo-50 p-4">
              <Bot size={32} className="text-indigo-600" />
            </div>

            <h3 className="mt-4 font-semibold text-gray-800">
              Ask your document anything
            </h3>

            <p className="mt-2 max-w-sm text-sm text-gray-500">
              Ask about important points, definitions, explanations,
              or specific information in your PDF.
            </p>
          </div>
        )}

        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex gap-3 ${
              message.role === "user" ? "justify-end" : "justify-start"
            }`}
          >
            {message.role === "assistant" && (
              <div className="h-fit rounded-lg bg-indigo-50 p-2">
                <Bot size={18} className="text-indigo-600" />
              </div>
            )}

            <div
              className={`max-w-[85%] whitespace-pre-wrap break-words rounded-2xl px-4 py-3 text-sm leading-6 sm:max-w-[75%] ${
                message.role === "user"
                  ? "rounded-br-sm bg-indigo-600 text-white"
                  : "rounded-bl-sm bg-gray-100 text-gray-800"
              }`}
            >
              {message.content}
            </div>

            {message.role === "user" && (
              <div className="h-fit rounded-lg bg-gray-100 p-2">
                <User size={18} className="text-gray-600" />
              </div>
            )}
          </div>
        ))}

        {loading && (
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-indigo-50 p-2">
              <Bot size={18} className="text-indigo-600" />
            </div>

            <div className="flex items-center gap-2 rounded-xl bg-gray-100 px-4 py-3 text-sm text-gray-500">
              <LoaderCircle size={16} className="animate-spin" />
              Searching your document...
            </div>
          </div>
        )}

        {error && (
          <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
            {error}
          </p>
        )}
      </div>

      {/* Input */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 border-t border-gray-100 p-3 sm:p-4"
      >
        <input
          type="text"
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          placeholder="Ask something about your document..."
          disabled={loading}
          className="min-w-0 flex-1 rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 disabled:bg-gray-50"
        />

        <button
          type="submit"
          disabled={loading || !question.trim()}
          className="rounded-xl bg-indigo-600 p-3 text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
          aria-label="Send question"
        >
          <Send size={18} />
        </button>
      </form>
    </div>
  );
};

export default DocumentQAChat;