import React, { useCallback, useEffect, useRef, useState } from "react";
import { FaRobot, FaTimes, FaPaperPlane } from "react-icons/fa";

const profile = {
  name: "Venkatesh L",
  role: "React.js Front-End Developer",
  location: "Bangalore, India",
  email: "vlvenky02@gmail.com",
  skills: [
    "React.js",
    "JavaScript",
    "TypeScript",
    "HTML5",
    "CSS3",
    "Tailwind CSS",
    "Redux",
    "Next.js",
    "Git",
    "UI/UX",
  ],
};

const suggestions = [
  "What are your React.js skills?",
  "What is the virtual DOM?",
  "Explain React hooks",
  "Are you available for work?",
  "How can I contact you?",
];

const getAnswer = (question) => {
  const text = question.toLowerCase();

  if (/hello|^hi\b|hey/.test(text)) {
    return `Hi! I'm ${profile.name}'s portfolio assistant. Ask me about React, JavaScript, front-end development, or Venkatesh's availability.`;
  }
  if (/skill|technology|stack|react|javascript|typescript|tech/.test(text)) {
    return `Venkatesh specializes in React.js and modern front-end development. His core stack includes ${profile.skills.join(", ")}.`;
  }
  if (/virtual dom/.test(text)) {
    return "The Virtual DOM is an in-memory representation of the real DOM. React compares the previous and new virtual trees, calculates the smallest changes, and updates only affected real-DOM nodes for better rendering efficiency.";
  }
  if (/hook|useeffect|usestate|usereducer|usememo|usecallback/.test(text)) {
    return "React Hooks let function components manage state and lifecycle behavior. useState stores state, useEffect handles side effects, useContext shares context, useMemo caches computed values, and useCallback memoizes functions.";
  }
  if (/state vs props|props vs state|props.*state|state.*props/.test(text)) {
    return "Props are read-only inputs passed from a parent to a child. State is component-owned data that can change over time and trigger a re-render.";
  }
  if (/jsx/.test(text)) {
    return "JSX is a JavaScript syntax extension that looks similar to HTML. It makes component structures easier to write and is compiled into React element creation calls.";
  }
  if (/accessib|a11y|aria|keyboard/.test(text)) {
    return "For accessible front-end development, use semantic HTML, keyboard navigation, visible focus states, ARIA only where needed, sufficient color contrast, descriptive labels, and screen-reader testing.";
  }
  if (/performance|optimi|lazy|memoization|bundle/.test(text)) {
    return "Frontend performance improvements include code splitting, lazy loading, React.memo or useMemo where appropriate, stable keys, optimized images, avoiding unnecessary renders, and monitoring bundle size and Core Web Vitals.";
  }
  if (/css|tailwind|responsive|grid|flex/.test(text)) {
    return "Venkatesh builds responsive interfaces using modern CSS, Tailwind CSS, Flexbox, Grid, mobile-first breakpoints, and reusable design patterns.";
  }
  if (/redux|context api/.test(text)) {
    return "Redux is useful for complex shared application state with predictable updates. React Context works well for lower-frequency global concerns such as theme or authentication. The best choice depends on app size and update patterns.";
  }
  if (/available|hire|hiring|job|work|opportunity/.test(text)) {
    return "Yes, Venkatesh is available for relevant work opportunities. Use the contact section or email vlvenky02@gmail.com to start a conversation.";
  }
  if (/contact|email|phone|message/.test(text)) {
    return `You can reach Venkatesh at ${profile.email}. You can also send a message using the Contact form in this portfolio.`;
  }
  if (/location|where|bangalore|bengaluru/.test(text)) {
    return `Venkatesh is based in ${profile.location}.`;
  }
  if (/service|offer|design|development|responsive|ui|ux/.test(text)) {
    return "Venkatesh offers React.js development, responsive web interfaces, UI/UX implementation, reusable components, performance optimization, deployment support, and Git/GitHub workflows.";
  }
  if (/experience|about|who|role|developer/.test(text)) {
    return `Venkatesh is a ${profile.role} who builds fast, accessible, responsive, and visually polished web experiences.`;
  }
  if (/resume|cv|download/.test(text)) {
    return "The About section provides Venkatesh's professional summary and contact details. A downloadable CV can be added when the PDF resume is available.";
  }

  return null;
};

const PortfolioChat = () => {
  const [open, setOpen] = useState(true);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      from: "bot",
      text: "Hi! Ask me about Venkatesh's skills, experience, or availability.",
    },
  ]);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  const sendMessage = useCallback(
    async (value = input) => {
      const question = value.trim();
      if (!question || loading) return;

      setMessages((current) => [...current, { from: "user", text: question }]);
      setInput("");

      const knownAnswer = getAnswer(question);
      if (knownAnswer) {
        window.setTimeout(() => {
          setMessages((current) => [
            ...current,
            { from: "bot", text: knownAnswer },
          ]);
        }, 250);
        return;
      }

      setLoading(true);

      try {
        const isLocalSite =
          window.location.hostname === "localhost" ||
          window.location.hostname === "127.0.0.1";
        const ollamaUrl = process.env.REACT_APP_OLLAMA_URL;
        const chatUrl = isLocalSite
          ? ollamaUrl || "http://localhost:11434/api/chat"
          : "/api/chat";
        const model = process.env.REACT_APP_OLLAMA_MODEL || "llama3.2";

        const response = await fetch(chatUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            model,
            stream: false,
            messages: [
              {
                role: "system",
                content:
                  "You are Venkatesh L's portfolio assistant. Answer only front-end development, React.js, JavaScript, TypeScript, CSS, UI/UX, web performance, accessibility, or Venkatesh's profile questions. Venkatesh is a React.js Front-End Developer in Bangalore. Email: vlvenky02@gmail.com. Skills: React.js, JavaScript, TypeScript, HTML5, CSS3, Tailwind CSS, Redux, Next.js, Git, UI/UX. Keep answers concise and professional.",
              },
              { role: "user", content: question },
            ],
          }),
        });

        if (!response.ok) throw new Error("Ollama request failed");

        const data = await response.json();
        const answer =
          data.message?.content ||
          data.response ||
          "I could not generate a response. Please try another front-end or portfolio question.";

        setMessages((current) => [...current, { from: "bot", text: answer }]);
      } catch (error) {
        const isLocalSite =
          window.location.hostname === "localhost" ||
          window.location.hostname === "127.0.0.1";
        setMessages((current) => [
          ...current,
          {
            from: "bot",
            text: isLocalSite
              ? "Local AI is unavailable. Start Ollama with `ollama run llama3.2`, then refresh this page."
              : "Live AI is not configured on this website yet. I can still answer portfolio, React.js, JavaScript, CSS, and availability questions.",
          },
        ]);
      } finally {
        setLoading(false);
      }
    },
    [input, loading],
  );

  useEffect(() => {
    const handleBannerSearch = (event) => {
      setOpen(true);
      const query = event.detail?.query?.trim();
      if (query) {
        window.setTimeout(() => sendMessage(query), 100);
      }
    };

    window.addEventListener("portfolio-chat-search", handleBannerSearch);
    return () =>
      window.removeEventListener("portfolio-chat-search", handleBannerSearch);
  }, [sendMessage]);

  return (
    <div className="fixed bottom-4 right-4 z-[60]">
      {open && (
        <section
          role="dialog"
          aria-label="Portfolio chat assistant"
          className="mb-3 flex h-[430px] w-[min(360px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-white/30 bg-white/95 shadow-2xl backdrop-blur-xl"
        >
          <header className="flex items-center justify-between bg-slate-900 px-4 py-3 text-white">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500">
                <FaRobot />
              </span>
              <div>
                <p className="font-bold">Portfolio Assistant</p>
                <p className="text-xs text-emerald-300">Online</p>
              </div>
            </div>
            <button
              type="button"
              aria-label="Close chat"
              onClick={() => setOpen(false)}
              className="rounded-full p-2 text-slate-300 hover:bg-white/10 hover:text-white"
            >
              <FaTimes />
            </button>
          </header>

          <div className="flex-1 space-y-3 overflow-y-auto bg-slate-50 p-4">
            {messages.map((message, index) => (
              <div
                key={`${message.from}-${index}`}
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  message.from === "bot"
                    ? "rounded-tl-sm bg-white text-slate-700 shadow"
                    : "ml-auto rounded-tr-sm bg-slate-900 text-white"
                }`}
              >
                {message.text}
              </div>
            ))}
            {messages.length === 1 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => sendMessage(suggestion)}
                    className="rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:border-emerald-400 hover:text-emerald-700"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            )}
            {loading && (
              <div className="flex justify-center">
                <div className="loader" />
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              sendMessage();
            }}
            className="flex gap-2 border-t border-slate-200 bg-white p-3"
          >
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask about Venkatesh or anything ..."
              aria-label="Chat message"
              className="min-w-0 flex-1 rounded-full border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-900 text-white hover:bg-emerald-600"
            >
              <FaPaperPlane />
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-label={open ? "Close portfolio chat" : "Open portfolio chat"}
        className="ml-auto flex h-14 w-14 items-center justify-center rounded-full bg-slate-900 text-xl text-white shadow-xl ring-4 ring-white/40 transition hover:-translate-y-1 hover:bg-emerald-600"
      >
        {open ? <FaTimes /> : <FaRobot />}
      </button>
    </div>
  );
};

export default PortfolioChat;
