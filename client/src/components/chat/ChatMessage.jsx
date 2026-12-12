import { Bot, User } from "lucide-react";
import AnalysisResult from "./AnalysisResult";

const ChatMessage = ({ message }) => {
  const isUser = message.role === "user";

  return (
    <div className={`flex gap-3 ${isUser ? "justify-end" : "justify-start"}`}>
      {!isUser && (
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-indigo-600">
          <Bot size={19} />
        </div>
      )}

      <div
        className={`min-w-0 max-w-[90%] rounded-2xl px-4 py-3 sm:max-w-[80%] ${
          isUser
            ? "rounded-br-sm bg-indigo-600 text-white"
            : "rounded-bl-sm border border-gray-200 bg-white text-gray-800"
        }`}
      >
        {isUser ? (
          <p className="whitespace-pre-wrap break-words text-sm leading-6">
            {message.content}
          </p>
        ) : message.result ? (
          <AnalysisResult result={message.result} />
        ) : (
          <p className="whitespace-pre-wrap break-words text-sm leading-6">
            {message.content}
          </p>
        )}
      </div>

      {isUser && (
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gray-200 text-gray-600">
          <User size={19} />
        </div>
      )}
    </div>
  );
};

export default ChatMessage;