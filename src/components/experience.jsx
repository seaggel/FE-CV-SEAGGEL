export default function Experience({ experience }) {
  return (
    <div className="mt-6">
      <h2 className="text-xl font-semibold border-b pb-1">Experience</h2>

      {experience.map((exp, idx) => (
        <div key={idx} className="mt-2">
          <p className="font-semibold">
            {exp.role} - {exp.company}
          </p>
          <p className="text-gray-600">{exp.year}</p>
          <p>{exp.description}</p>
        </div>
      ))}
    </div>
  );
}