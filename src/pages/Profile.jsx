import { useState } from "react";

export default function Profile({
  role = "STUDENT",
  defaultName = "Aarav Sharma",
  email = "aarav@example.com",
}) {
  const [fullName, setFullName] = useState(defaultName);
  const [password, setPassword] = useState("");
  const [saved, setSaved] = useState(false);

  const initials = fullName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  const badgeStyle = () => {
    if (role === "ADMIN") return "bg-rose-100 text-rose-700";
    if (role === "INSTRUCTOR") return "bg-purple-100 text-purple-700";
    return "bg-blue-100 text-blue-700";
  };

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setPassword("");
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-xl mx-auto bg-white rounded-2xl border border-slate-200 p-8 space-y-6">
      <div className="flex items-center gap-4 pb-6 border-b border-slate-100">
        <div className="w-16 h-16 rounded-full bg-indigo-100 text-[#4F46E5] flex items-center justify-center text-xl font-bold">
          {initials}
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-900">{fullName}</h2>
          <span
            className={`inline-block mt-1 px-2.5 py-0.5 text-xs font-bold rounded-full ${badgeStyle()}`}
          >
            {role}
          </span>
        </div>
      </div>

      {saved && (
        <div className="p-3.5 bg-emerald-50 border border-emerald-200 text-[#10B981] text-sm font-semibold rounded-lg">
          Profile changes saved successfully!
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Email Address
          </label>
          <input
            type="email"
            disabled
            value={email}
            className="w-full px-3.5 py-2.5 bg-slate-100 border border-slate-200 text-slate-500 rounded-lg text-sm cursor-not-allowed"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Full Name
          </label>
          <input
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full px-3.5 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            New Password
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Leave blank to keep current password"
            className="w-full px-3.5 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
          />
        </div>

        <button
          type="submit"
          className="w-full py-2.5 bg-[#4F46E5] hover:bg-indigo-700 text-white font-semibold rounded-lg text-sm transition"
        >
          Save Changes
        </button>
      </form>
    </div>
  );
}
