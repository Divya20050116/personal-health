import React, { useState, useEffect } from "react";
import API from "../api";

function Medical() {
  const [records, setRecords] = useState([]);
  const [form, setForm] = useState({
    date: "",
    systolic: "",
    diastolic: "",
    fasting_glucose: "",
    heart_rate: "",
    spo2: "",
    notes: ""
  });

  // Fetch all medical records
  const fetchRecords = async () => {
    try {
      const res = await API.get("medical/");
      setRecords(res.data);
    } catch (err) {
      console.error("Failed to fetch medical records", err);
    }
  };

  useEffect(() => {
    fetchRecords();
  }, []);

  // Handle input change
  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("medical/", form);
      setForm({
        date: "",
        systolic: "",
        diastolic: "",
        fasting_glucose: "",
        heart_rate: "",
        spo2: "",
        notes: ""
      });
      fetchRecords();
    } catch (err) {
      console.error(err);
    }
  };

  // Handle delete
  const handleDelete = async (id) => {
    try {
      await API.delete(`medical/${id}/`);
      fetchRecords();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h2>Medical Records</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="systolic"
          placeholder="Systolic"
          value={form.systolic}
          onChange={handleChange}
        />
        <input
          type="number"
          name="diastolic"
          placeholder="Diastolic"
          value={form.diastolic}
          onChange={handleChange}
        />
        <input
          type="number"
          step="0.1"
          name="fasting_glucose"
          placeholder="Fasting Glucose"
          value={form.fasting_glucose}
          onChange={handleChange}
        />
        <input
          type="number"
          name="heart_rate"
          placeholder="Heart Rate"
          value={form.heart_rate}
          onChange={handleChange}
        />
        <input
          type="number"
          name="spo2"
          placeholder="SpO2"
          value={form.spo2}
          onChange={handleChange}
        />
        <input
          type="text"
          name="notes"
          placeholder="Notes"
          value={form.notes}
          onChange={handleChange}
        />
        <button type="submit">Add Record</button>
      </form>

      <ul>
        {records.map((r) => (
          <li key={r.id}>
            {r.date} - {r.systolic}/{r.diastolic} mmHg, Glucose:{" "}
            {r.fasting_glucose}, HR: {r.heart_rate}, SpO2: {r.spo2}
            <button onClick={() => handleDelete(r.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Medical;
