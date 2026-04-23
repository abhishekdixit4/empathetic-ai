import { Bot, User } from "lucide-react";

type MessageBubbleProps = {
  role: "user" | "assistant";
  content: string;
};

const MessageBubble = ({ role, content }: MessageBubbleProps) => {
  const isUser = role === "user";

  return (
    <div className={`flex items-end gap-2 ${isUser ? "justify-end" : "justify-start"}`}>
      {!isUser && (
        <div className="h-8 w-8 rounded-full border border-white/20 bg-white/10 backdrop-blur-xl flex items-center justify-center">
          <Bot size={16} className="text-cyan-200" />
        </div>
      )}
      <div
        className={[
          "max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-soft transition-all",
          isUser
            ? "rounded-br-sm bg-primary text-primary-foreground"
            : "rounded-bl-sm border border-white/20 bg-white/10 text-foreground backdrop-blur-2xl",
        ].join(" ")}
      >
        {content}
      </div>
      {isUser && (
        <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
          <User size={16} className="text-primary-foreground" />
        </div>
      )}
    </div>
  );
};

export default MessageBubble;
