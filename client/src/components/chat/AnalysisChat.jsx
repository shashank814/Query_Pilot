import { useState, useRef, useEffect } from "react";
import { Send, LoaderCircle, Sparkles, RotateCcw } from "lucide-react";
import analysisApi from "../../api/analysisApi";
import ChatMessage from "./ChatMessage";

const AnalysisChat = ({ datasetId }) => {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Hello! I'm QueryPilot AI. Ask me anything about your selected dataset."
    }
  ]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [pendingClarification, setPendingClarification] = useState(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const startNewQuestion = () => setPendingClarification(null);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const userMessage = question.trim();
    if (!userMessage || loading) return;

    const currentClarification = pendingClarification;
    const clarificationContext = currentClarification
      ? {
          ...currentClarification,
          answer: userMessage
        }
      : null;
    const questionForAnalysis = currentClarification?.originalQuestion || userMessage;

    setQuestion("");
    setError("");
    setMessages((previous) => [...previous, { role: "user", content: userMessage }]);
    setLoading(true);

    try {
      const response = await analysisApi.askQuestion(
        datasetId,
        questionForAnalysis,
        clarificationContext
      );

      if (response.clarificationNeeded) {
        setPendingClarification({
          originalQuestion: currentClarification?.originalQuestion || userMessage,
          clarificationQuestion: response.message
        });
        setMessages((previous) => [...previous, {
          role: "assistant",
          content: response.message || "Please clarify which column you want me to use."
        }]);
      } else if (response.success && response.result) {
        setPendingClarification(null);
        setMessages((previous) => [...previous, {
          role: "assistant",
          result: response.result
        }]);
      } else {
        setPendingClarification(null);
        const message = response.message || "I couldn't complete that analysis.";
        setError(message);
        setMessages((previous) => [...previous, { role: "assistant", content: message }]);
      }
    } catch (requestError) {
      const errorMessage = requestError.response?.data?.message || "Something went wrong while analyzing your question.";
      setError(errorMessage);
      setMessages((previous) => [...previous, {
        role: "assistant",
        content: `Sorry, I couldn't complete that analysis. ${errorMessage}`
      }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-[calc(100vh-12rem)] min-h-[500px] flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white">
      <div className="flex items-center gap-3 border-b border-gray-100 p-4 sm:p-5">
        <div className="rounded-xl bg-indigo-100 p-2 text-indigo-600"><Sparkles size={21} /></div>
        <div className="min-w-0">
          <h2 className="font-bold text-gray-900">QueryPilot AI</h2>
          <p className="text-xs text-gray-500">Ask questions about your data</p>
        </div>
        {pendingClarification && (
          <button
            type="button"
            onClick={startNewQuestion}
            className="ml-auto inline-flex shrink-0 items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-medium text-gray-500 hover:bg-gray-100"
          >
            <RotateCcw size={14} /> New question
          </button>
        )}
      </div>

      <div className="flex-1 space-y-5 overflow-y-auto bg-gray-50/70 p-4 sm:p-6">
        {messages.map((message, index) => <ChatMessage key={index} message={message} />)}
        {loading && (
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-100 text-indigo-600"><Sparkles size={19} /></div>
            <div className="flex items-center gap-2 rounded-2xl border border-gray-200 bg-white px-4 py-3">
              <LoaderCircle size={16} className="animate-spin text-indigo-600" />
              <span className="text-sm text-gray-500">Analyzing your data...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {error && <div className="border-t border-red-100 bg-red-50 px-4 py-2 text-sm text-red-600">{error}</div>}

      <form onSubmit={handleSubmit} className="flex items-end gap-2 border-t border-gray-100 bg-white p-3 sm:gap-3 sm:p-4">
        <textarea
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey) {
              event.preventDefault();
              handleSubmit(event);
            }
          }}
          placeholder={pendingClarification ? "Answer the clarification question..." : "Ask something about your dataset..."}
          rows={1}
          className="max-h-32 min-h-12 min-w-0 flex-1 resize-y rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
        />
        <button
          type="submit"
          disabled={!question.trim() || loading}
          aria-label="Send question"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? <LoaderCircle size={19} className="animate-spin" /> : <Send size={19} />}
        </button>
      </form>
    </div>
  );
};

export default AnalysisChat;
