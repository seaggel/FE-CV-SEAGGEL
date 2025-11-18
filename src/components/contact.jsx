export default function Contact({ contact }) {
  return (
    <div className="mt-4 space-y-1">
      <p><strong>Email:</strong> {contact.email}</p>
      <p><strong>Phone:</strong> {contact.phone}</p>
      <p>
        <strong>LinkedIn:</strong>
        <a href={contact.linkedin} className="text-blue-600">
          {contact.linkedin}
        </a>
      </p>
    </div>
  );
}