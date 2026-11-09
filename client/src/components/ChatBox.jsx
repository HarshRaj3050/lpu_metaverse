import { useAtom } from "jotai";
import { useState, useEffect, useRef } from "react";
import {
  messagesAtom,
  currentUserAtom,
  inMetaverseAtom,
  socket,
} from "./SocketManager";
import Phone from "./phone/Phone";
import { VoiceChat } from "./VoiceChat";

export const ChatBox = () => {
  const [messages] = useAtom(messagesAtom);
  const [currentUsername] = useAtom(currentUserAtom);
  const [inMetaverse] = useAtom(inMetaverseAtom);
  const [inputValue, setInputValue] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [activePage, setActivePage] = useState("home");
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (activePage !== "chat") return;
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, activePage]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (inputValue.trim() && inMetaverse) {
      socket.emit("message", inputValue);
      setInputValue("");
    }
  };

  const handleBack = () => {
    if (activePage !== "home") {
      setActivePage("home");
      return;
    }

    setIsOpen(false);
  };

  const closePhone = () => {
    setActivePage("home");
    setIsOpen(false);
  };

  if (!inMetaverse) return null;

  return (
    <>
      <style>{`
        .cb-messages::-webkit-scrollbar       { width: 6px; }
        .cb-messages::-webkit-scrollbar-track { background: #f1f1f1; border-radius: 10px; }
        .cb-messages::-webkit-scrollbar-thumb { background: #667eea; border-radius: 10px; }
        .cb-messages::-webkit-scrollbar-thumb:hover { background: #764ba2; }
        .cb-input:focus { border-color: #667eea; outline: none; }
      `}</style>

      {!isOpen && (
        <button
          type="button"
          className="fixed bottom-5 right-5 z-[1101] flex h-14 w-14 items-center justify-center rounded-full bg-black text-white shadow-lg transition-transform hover:scale-105"
          onClick={() => {
            setActivePage("home");
            setIsOpen(true);
          }}
          aria-label="Open chat phone"
          title="Open chat"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            className="h-7 w-7"
          >
            <rect x="6" y="2.5" width="12" height="19" rx="2" />
            <path d="M10 5h4M11 18.5h2" />
          </svg>
        </button>
      )}

      <div
        className={`fixed inset-0 z-[1100] flex items-center w-full justify-end pr-[8vw] transition-colors duration-500 ${
          isOpen ? "bg-black/20" : "bg-transparent"
        }`}
        style={{ pointerEvents: isOpen ? "auto" : "none" }}
        aria-hidden={!isOpen}
      >
        <Phone
          className="transition-transform duration-500 ease-in-out"
          style={{
            width: "min(90vw, 44.2dvh)",
            transform: isOpen ? "translateY(0)" : "translateY(110%)",
          }}
        >
          <div className="flex h-full w-full min-h-0 flex-col bg-gradient-to-b from-slate-50 to-slate-200 text-slate-900">
            <header
              className="flex shrink-0 items-center justify-between border-b border-slate-200 bg-white/95 px-3 pb-3 pt-[3%]"
            >
              <button
                type="button"
                onClick={handleBack}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100"
                aria-label="Go back"
              >
                &larr; Back
              </button>
              <h2 className="m-0 text-sm font-semibold">
                {activePage === "home"
                  ? "Apps"
                  : activePage === "chat"
                    ? "Chat"
                    : "Voice"}
              </h2>
              <button
                type="button"
                onClick={closePhone}
                className="rounded-lg px-3 py-2 text-lg leading-none text-slate-700 transition-colors hover:bg-slate-100"
                aria-label="Close phone"
                title="Close phone"
              >
                &times;
              </button>
            </header>

            {activePage === "home" ? (
              <main className="grid flex-1 content-start grid-cols-3 gap-3 p-5">
                <button
                  type="button"
                  onClick={() => setActivePage("chat")}
                  className="flex w-20 flex-col items-center gap-2 rounded-xl p-2 text-sm font-medium text-slate-800 transition-colors hover:bg-white/70"
                  aria-label="Open Chat app"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-lg">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      className="h-7 w-7"
                    >
                      <path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H6l-3 2 1-4.1A7.5 7.5 0 1 1 20 11.5Z" />
                      <path d="M8 11.5h8M8 14.5h5" />
                    </svg>
                  </span>
                  Chat
                </button>
                <button
                  type="button"
                  onClick={() => setActivePage("voice")}
                  className="flex w-20 flex-col items-center gap-2 rounded-xl p-2 text-sm font-medium text-slate-800 transition-colors hover:bg-white/70"
                  aria-label="Open Voice app"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-lg">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      className="h-7 w-7"
                    >
                      <rect x="9" y="3" width="6" height="12" rx="3" />
                      <path d="M5 11a7 7 0 0 0 14 0M12 18v3m-4 0h8" />
                    </svg>
                  </span>
                  Voice
                </button>
              </main>
            ) : (
              activePage === "chat" ? (
                <section className="flex min-h-0 flex-1 flex-col bg-[#f5f5f5]">
                  <div className="border-b border-slate-200 bg-white px-4 py-2 text-xs text-slate-500">
                    Signed in as {currentUsername || "Guest"}
                  </div>
                  <div className="cb-messages flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto p-3">
                    {messages.map((msg, index) => {
                      const isOwn = msg.senderName === currentUsername;
                      return (
                        <div
                          key={index}
                          className={`flex max-w-[85%] flex-col gap-0.5 break-words rounded-lg px-3 py-2
                            ${isOwn
                              ? "self-end bg-[rgb(102,102,255)] text-white"
                              : "self-start border border-[#ddd] bg-white text-[#333]"
                            }`}
                        >
                          <span className="text-[12px] font-semibold opacity-80">
                            {msg.senderName}
                          </span>
                          <span className="text-[14px] leading-[1.4]">
                            {msg.text}
                          </span>
                          <span className="text-[11px] opacity-60">
                            {new Date(msg.timestamp).toLocaleTimeString()}
                          </span>
                        </div>
                      );
                    })}
                    <div ref={messagesEndRef} />
                  </div>

                  <form
                    onSubmit={handleSendMessage}
                    className="flex shrink-0 gap-1.5 border-t border-[#ddd] bg-white p-2.5"
                  >
                    <input
                      type="text"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      placeholder="Type a message..."
                      maxLength="200"
                      className="cb-input min-w-0 flex-1 rounded-md border border-[#ddd] px-3 py-2 text-sm transition-colors duration-200"
                    />
                    <button
                      type="submit"
                      disabled={!inputValue.trim()}
                      className="rounded-md border-none bg-[rgb(102,102,255)] px-4 py-2 font-semibold text-white transition-opacity duration-200 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      Send
                    </button>
                  </form>
                </section>
              ) : null
            )}
            <VoiceChat embedded visible={activePage === "voice"} />
          </div>
        </Phone>
      </div>
    </>
  );
};
