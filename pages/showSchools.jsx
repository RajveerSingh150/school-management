// pages/showSchools.jsx
import { useEffect, useState } from "react";

export default function ShowSchools() {
  const [schools, setSchools] = useState([]);

  useEffect(() => {
    fetch("/api/getSchools")
      .then(res => res.json())
      .then(data => setSchools(data));
  }, []);

  return (
    <div className="p-6 grid md:grid-cols-3 gap-6">
      {schools.map((school) => (
        <div key={school.id} className="border p-4 rounded shadow">
          <img src={`/schoolImages/${school.image}`} alt={school.name} className="h-40 w-full object-cover"/>
          <h2 className="text-xl font-bold">{school.name}</h2>
          <p>{school.address}, {school.city}</p>
        </div>
      ))}
    </div>
  );
}
