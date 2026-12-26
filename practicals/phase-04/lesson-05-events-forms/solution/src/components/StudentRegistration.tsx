import { useState } from "react";

type Student = { name: string; email: string; age: number; course: string };

export default function StudentRegistration() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState<number>(0);
  const [course, setCourse] = useState("");
  const [submitted, setSubmitted] = useState<Student | null>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted({ name, email, age, course });
  };

  return (
    <main>
      <h1>Student Registration</h1>
      <form onSubmit={handleSubmit}>
        <label>
          Name
          <input value={name} onChange={(event: React.ChangeEvent<HTMLInputElement>) => setName(event.target.value)} required />
        </label>
        <label>
          Email
          <input type="email" value={email} onChange={(event: React.ChangeEvent<HTMLInputElement>) => setEmail(event.target.value)} required />
        </label>
        <label>
          Age
          <input type="number" min="1" value={age || ""} onChange={(event: React.ChangeEvent<HTMLInputElement>) => setAge(Number(event.target.value))} required />
        </label>
        <label>
          Course
          <select value={course} onChange={(event: React.ChangeEvent<HTMLSelectElement>) => setCourse(event.target.value)} required>
            <option value="">Select a course</option>
            <option value="ICT">ICT</option>
            <option value="Software Engineering">Software Engineering</option>
          </select>
        </label>
        <button type="submit">Register</button>
      </form>
      {submitted && (
        <section>
          <h2>Student Registration Successful!</h2>
          <p>Name: {submitted.name}</p>
          <p>Email: {submitted.email}</p>
          <p>Age: {submitted.age}</p>
          <p>Course: {submitted.course}</p>
        </section>
      )}
    </main>
  );
}
