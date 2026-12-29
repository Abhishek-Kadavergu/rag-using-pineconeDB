import { NavLink } from "react-router-dom";
import { MessageSquare, FileText, Bot } from "lucide-react";

export default function Sidebar() {
  const linkStyle = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-lg transition ${
      isActive
        ? "bg-blue-600 text-white"
        : "text-gray-400 hover:bg-gray-800 hover:text-white"
    }`;

  return (
    <aside className="w-64 bg-gray-950 text-white min-h-screen p-5">
      <div className="flex items-center gap-3 mb-10">
        <div className="bg-blue-600 p-2 rounded-lg">
          <Bot size={24} />
        </div>
        <h1 className="text-xl font-bold">DocuMind AI</h1>
      </div>

      <p className="text-xs text-gray-500 uppercase mb-3">
        Workspace
      </p>

      <nav className="space-y-2">
        <NavLink to="/" end className={linkStyle}>
          <MessageSquare size={19} />
          Chat
        </NavLink>

        <NavLink to="/documents" className={linkStyle}>
          <FileText size={19} />
          Documents
        </NavLink>
      </nav>

      <div className="absolute bottom-6 left-5 text-xs text-gray-500">
        Powered by Pinecone + Groq
      </div>
    </aside>
  );
}