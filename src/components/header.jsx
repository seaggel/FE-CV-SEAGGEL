export default function Header({ name, summary }) {
  return (
    <div>
      <h1 className="text-3xl font-bold">{name}</h1>
      <p className="mt-2 text-gray-700">{summary}</p>
    </div>
  );
}