function Welcome() {
  const studentName: string = "Pawan";
  const course: string = "ICT";
  return (
    <div>
      <h1>Welcome to React!</h1>
      <h2>{studentName}</h2>
      <p>Course: {course}</p>
    </div>
  );
}
export default Welcome;
