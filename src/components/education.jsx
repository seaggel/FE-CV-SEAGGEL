export default function Education({ education }) {
  return (
    <div className="mt-6">
      <h2 className="text-xl font-semibold border-b pb-1">Education</h2>

      {education.map((edu, idx) => (
        <div key={idx} className="mt-2">
          <p className="font-semibold">
            {edu.degree} - {edu.school}
          </p>
          <p className="text-gray-600">{edu.year}</p>
        </div>
      ))}
    </div>
  );
}