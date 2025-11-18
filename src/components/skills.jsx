export default function Skills({ skills }) {
  return (
    <div className="mt-6">
      <h2 className="text-xl font-semibold border-b pb-1">Skills</h2>

      <div className="flex flex-wrap gap-2 mt-2">
        {skills.map((skill, idx) => (
          <span
            key={idx}
            className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full"
          >
            {skill.name}
          </span>
        ))}
      </div>
    </div>
  );
}
