import React, { useEffect, useState } from "react";
import Header from "./header.jsx";
import Contact from "./contact.jsx";
import Education from "./education.jsx";
import Experience from "./experience.jsx";
import Skills from "./skills.jsx";

export default function CV() {
  const [cv, setCv] = useState(null);

  useEffect(() => {
  fetch("/cv.json")
    .then(res => res.json())
    .then(data => setCv(data))
    .catch(err => console.error(err));
}, []);


  if (!cv) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="max-w-4xl mx-auto bg-pink-200 shadow-lg rounded-xl mt-10 p-6 flex flex-col md:flex-row gap-6">
      {/* Foto */}
      <div className="flex-shrink-0">
        <img src={cv.photo} alt={cv.name} className="w-40 h-40 rounded-full object-cover mx-auto"/>
      </div>

      {/* Konten */}
      <div className="flex-1">
        <Header name={cv.name} summary={cv.summary} />
        <Contact contact={cv.contact} />
        <Education education={cv.education} />
        <Experience experience={cv.experience} />
        <Skills skills={cv.skills} />
      </div>
    </div>
  );
}