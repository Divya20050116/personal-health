import React, { useState, useEffect } from "react";
import API from "../api";

function Weight() {
  const [records, setRecords] = useState([]);
  const [form, setForm] = useState({
    date: "",
    weight: "",
    notes: ""
  });

  const fetchRecords = async () => {
    try {
      const res = await API.get("weights/");
      setRecords(res.data);
    } catch (err) { console.error(err); }
  };

  useEffect(() => { fetchRecords(); }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("weights/", form);
      setForm({ date: "", weight: "", notes: "" });
      fetchRecords();
    } catch (err) { console.error(err); }
  };

  const handleDelete = async (id) => {
    try {
      await API.delete(`weights/${id}/`);
      fetchRecords();
    } catch (err) { console.error(err); }
  };

  return (
    <div>
      <h2>Weight Records</h2>
      <form onSubmit={handleSubmit}>
        <input type="date" name="date" value={form.date} onChange={handleChange} required />
        <input type="number" name="weight" placeholder="Weight (kg)" value={form.weight} onChange={handleChange} />
        <input type="text" name="notes" placeholder="Notes" value={form.notes} onChange={handleChange} />
        <button type="submit">Add Record</button>
      </form>
      <ul>
        {records.map((r) => (
          <li key={r.id}>
            {r.date} - {r.weight} kg - {r.notes}
            <button onClick={() => handleDelete(r.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Weight;
