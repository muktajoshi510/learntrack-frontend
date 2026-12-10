import { useState } from "react";
import { Search, CheckCircle, Ban, Trash2 } from "lucide-react";
import { initialPlatformUsers } from "../../data/learnTrackData";
import toast from "react-hot-toast";

export default function ManageUsers() {
  const [users, setUsers] = useState(initialPlatformUsers);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("ALL");

  const filtered = users.filter(
    (u) =>
      (u.name.toLowerCase().includes(search.toLowerCase()) ||
        u.email.toLowerCase().includes(search.toLowerCase())) &&
      (roleFilter === "ALL" || u.role === roleFilter)
  );

  const updateStatus = (id, newStatus, msg) => {
    setUsers(users.map((u) => (u.id === id ? { ...u, status: newStatus } : u)));
    toast.success(msg);
  };

  const handleDelete = (id) => {
    setUsers(users.filter((u) => u.id !== id));
    toast.success("User account removed");
  };

  const statusPill = (status) => {
    if (status === "ACTIVE") return "bg-emerald-100 text-[#10B981]";
    if (status === "PENDING") return "bg-amber-100 text-amber-700";
    return "bg-red-100 text-red-700";
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-4 rounded-xl border border-slate-200 flex flex-wrap justify-between items-center gap-4">
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
          />
        </div>

        <div className="flex gap-2">
          {["ALL", "STUDENT", "INSTRUCTOR"].map((r) => (
            <button
              key={r}
              onClick={() => setRoleFilter(r)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold ${
                roleFilter === r ? "bg-[#4F46E5] text-white" : "bg-slate-100 text-slate-600"
              }`}
            >
              {r === "ALL" ? "All Users" : r}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500 border-b border-slate-200">
            <tr>
              <th className="p-4">User</th>
              <th className="p-4">Role</th>
              <th className="p-4">Joined Date</th>
              <th className="p-4">Status</th>
              <th className="p-4">Admin Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {filtered.map((u) => (
              <tr key={u.id}>
                <td className="p-4">
                  <p className="font-semibold text-slate-800">{u.name}</p>
                  <p className="text-xs text-slate-400">{u.email}</p>
                </td>
                <td className="p-4">
                  <span
                    className={`px-2.5 py-0.5 text-xs font-bold rounded-full ${
                      u.role === "INSTRUCTOR" ? "bg-purple-100 text-purple-700" : "bg-blue-100 text-blue-700"
                    }`}
                  >
                    {u.role}
                  </span>
                </td>
                <td className="p-4 text-xs text-slate-600">{u.joined}</td>
                <td className="p-4">
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${statusPill(u.status)}`}>
                    {u.status}
                  </span>
                </td>
                <td className="p-4 flex items-center gap-2">
                  {u.status === "PENDING" && (
                    <button
                      onClick={() => updateStatus(u.id, "ACTIVE", `${u.name} approved!`)}
                      className="px-3 py-1.5 bg-[#10B981] hover:bg-emerald-600 text-white text-xs font-semibold rounded-lg inline-flex items-center gap-1"
                    >
                      <CheckCircle className="w-3.5 h-3.5" /> Approve
                    </button>
                  )}
                  {u.status === "ACTIVE" && (
                    <button
                      onClick={() => updateStatus(u.id, "SUSPENDED", `${u.name} suspended`)}
                      className="px-3 py-1.5 border border-amber-300 text-amber-700 hover:bg-amber-50 text-xs font-semibold rounded-lg inline-flex items-center gap-1"
                    >
                      <Ban className="w-3.5 h-3.5" /> Suspend
                    </button>
                  )}
                  {u.status === "SUSPENDED" && (
                    <button
                      onClick={() => updateStatus(u.id, "ACTIVE", `${u.name} reactivated`)}
                      className="px-3 py-1.5 border border-emerald-300 text-[#10B981] hover:bg-emerald-50 text-xs font-semibold rounded-lg"
                    >
                      Activate
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(u.id)}
                    className="p-1.5 text-slate-400 hover:text-red-600"
                    title="Delete User"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
