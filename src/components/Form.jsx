import { useState } from "react";

const Form = () => {
  const [form, setForm] = useState({
    name: "",

    degree: "",
    year: "",
    email: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const key = e.target.name;
    setForm({ ...form, [key]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

if (!form.name || !form.degree || !form.year || !form.email) {
      setMessage("All fields are required");
    } else {
      setMessage("Form submitted successfully ");
      alert("Form submitted successfully"); 
      console.log(form);
    }
  };

  return (
    <form className="form-field" onSubmit={handleSubmit}>
      <div>
        <label htmlFor="name">Full Name:</label>
        <input
          id="name"
          name="name"
          value={form.name}
          onChange={handleChange}
        />
      </div>

      

      <div>
        <label htmlFor="degree">Degree:</label>
        <input
          id="degree"
          name="degree"
          value={form.degree}
          onChange={handleChange}
        />
      </div>

      <div>
        <label htmlFor="year">Passed Out Year:</label>
        <input
          id="year"
          name="year"
          value={form.year}
          onChange={handleChange}
        />
      </div>

      <div>
        <label htmlFor="email">Email:</label>
        <input
          id="email"
          name="email"
          value={form.email}
          onChange={handleChange}
        />
      </div>

      <button type="submit">Submit</button>

      <p>{message}</p>
    </form>
  );
};

export default Form;
