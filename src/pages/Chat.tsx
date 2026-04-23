import Navbar from "@/components/Navbar";
import ChatBox from "@/components/ChatBox";

const Chat = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_10%_10%,_rgba(59,130,246,0.25),_transparent_35%),radial-gradient(circle_at_80%_0%,_rgba(139,92,246,0.2),_transparent_35%),radial-gradient(circle_at_60%_90%,_rgba(20,184,166,0.2),_transparent_35%)]" />
      <Navbar />
      <main className="container mx-auto px-4 pt-28 pb-10">
        <ChatBox />
      </main>
    </div>
  );
};

export default Chat;
