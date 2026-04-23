import { useEffect, useMemo, useRef, useState } from "react";
import { Loader2, Send } from "lucide-react";
import { motion } from "framer-motion";
import MessageBubble from "@/components/MessageBubble";
import { createEmpatheticResponse, detectEmotion } from "@/utils/emotionDetector";

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

const CHAT_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/chat`;

const initialMessages: ChatMessage[] = [
  {
    id: "welcome",
    role: "assistant",
    content:
      "Hi, I am your AI wellness companion. How are you feeling right now? Your conversations are private and secure.",
  },
];

const quickPrompts = [
  "I feel stressed about work deadlines.",
  "I have anxiety before sleeping.",
  "I feel low and unmotivated today.",
  "Help me calm down in 2 minutes.",
];

const ChatBox = () => {
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const canSend = useMemo(() => input.trim().length > 0 && !isTyping, [input, isTyping]);

  const sendMessage = async () => {
    const value = input.trim();
    if (!value || isTyping) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: value,
    };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    const emotion = detectEmotion(value);
    const aiHistory = [...messages, userMessage].map((message) => ({
      role: message.role,
      content: message.content,
    }));

    // Help the model keep the mood-aware format requested by product requirements.
    const moodNudge = {
      role: "user" as const,
      content: `Mood signal: ${emotion}. Please respond with empathy, understanding, and one practical suggestion.`,
    };

    let assistantSoFar = "";
    try {
      const response = await fetch(CHAT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify({
          messages: [...aiHistory, moodNudge],
        }),
      });

      if (!response.ok) {
        const error = await response
          .json()
          .catch(() => ({ error: "Unable to get AI response right now." }));
        throw new Error(error.error || `Error ${response.status}`);
      }

      if (!response.body) throw new Error("AI stream not available.");

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let textBuffer = "";
      let streamDone = false;

      const upsertAssistant = (nextChunk: string) => {
        assistantSoFar += nextChunk;
        setMessages((prev) => {
          const last = prev[prev.length - 1];
          if (last?.role === "assistant") {
            return prev.map((item, index) =>
              index === prev.length - 1 ? { ...item, content: assistantSoFar } : item,
            );
          }
          return [
            ...prev,
            {
              id: `assistant-${Date.now()}`,
              role: "assistant",
              content: assistantSoFar,
            },
          ];
        });
      };

      while (!streamDone) {
        const { done, value: chunk } = await reader.read();
        if (done) break;
        textBuffer += decoder.decode(chunk, { stream: true });

        let newlineIndex = textBuffer.indexOf("\n");
        while (newlineIndex !== -1) {
          let line = textBuffer.slice(0, newlineIndex);
          textBuffer = textBuffer.slice(newlineIndex + 1);

          if (line.endsWith("\r")) line = line.slice(0, -1);
          if (line.startsWith(":") || line.trim() === "") {
            newlineIndex = textBuffer.indexOf("\n");
            continue;
          }
          if (!line.startsWith("data: ")) {
            newlineIndex = textBuffer.indexOf("\n");
            continue;
          }

          const jsonStr = line.slice(6).trim();
          if (jsonStr === "[DONE]") {
            streamDone = true;
            break;
          }

          try {
            const parsed = JSON.parse(jsonStr);
            const content = parsed.choices?.[0]?.delta?.content as string | undefined;
            if (content) upsertAssistant(content);
          } catch {
            // Incomplete JSON frame, keep buffer for next chunk.
          }
          newlineIndex = textBuffer.indexOf("\n");
        }
      }

      if (!assistantSoFar.trim()) {
        throw new Error("AI returned an empty response.");
      }
    } catch {
      const fallback = createEmpatheticResponse(value).response;
      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-fallback-${Date.now()}`,
          role: "assistant",
          content: fallback,
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="rounded-3xl border border-white/20 bg-white/10 backdrop-blur-2xl shadow-card overflow-hidden">
      <div className="border-b border-white/10 px-6 py-4">
        <h2 className="font-heading text-xl text-foreground">Empathetic Conversation</h2>
        <p className="text-sm text-muted-foreground">
          Your conversations are private and secure.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {quickPrompts.map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => setInput(prompt)}
              className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs text-muted-foreground transition hover:bg-white/20 hover:text-foreground"
            >
              {prompt}
            </button>
          ))}
        </div>
      </div>

      <div className="h-[58vh] min-h-[420px] overflow-y-auto px-4 py-5 space-y-4">
        {messages.map((message) => (
          <motion.div
            key={message.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <MessageBubble role={message.role} content={message.content} />
          </motion.div>
        ))}

        {isTyping && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground pl-1">
            <Loader2 size={16} className="animate-spin" />
            AI is thinking with empathy...
          </div>
        )}
        <div ref={endRef} />
      </div>

      <div className="border-t border-white/10 p-4">
        <div className="flex items-center gap-2">
          <input
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault();
                sendMessage();
              }
            }}
            placeholder="Share how you feel..."
            className="h-12 flex-1 rounded-2xl border border-white/20 bg-black/20 px-4 text-sm text-foreground outline-none transition focus:border-primary/60 focus:ring-2 focus:ring-primary/40"
          />
          <button
            type="button"
            onClick={sendMessage}
            disabled={!canSend}
            className="h-12 rounded-2xl bg-primary px-5 text-primary-foreground transition hover:scale-[1.02] hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatBox;
