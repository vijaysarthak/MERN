const projects = [
  { id: "P-101", name: "Campus Connect", owner: "Aarav", status: "In Review" },
  { id: "P-102", name: "FoodNow", owner: "Meera", status: "In Progress" },
  { id: "P-103", name: "SkillTrack", owner: "Sara", status: "Completed" }
];

const statusStyle = {
  "In Review": "bg-amber-100 text-amber-800",
  "In Progress": "bg-blue-100 text-blue-800",
  "Completed": "bg-emerald-100 text-emerald-800"
};

export default function ProjectTable() {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
      <table className="w-full min-w-[560px] text-left text-sm">
        <thead className="bg-slate-50 text-xs uppercase text-slate-500">
          <tr><th className="p-4">Project ID</th><th className="p-4">Project</th>
            <th className="p-4">Owner</th><th className="p-4">Status</th></tr>
        </thead>
        <tbody>
          {projects.map(project => (
            <tr key={project.id} className="border-t border-slate-100 hover:bg-slate-50">
              <td className="p-4 font-medium">{project.id}</td>
              <td className="p-4">{project.name}</td>
              <td className="p-4">{project.owner}</td>
              <td className="p-4"><span className={`rounded-full px-3 py-1 text-xs ${statusStyle[project.status]}`}>
                {project.status}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
