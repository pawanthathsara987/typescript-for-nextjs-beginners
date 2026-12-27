const projects = [
  "Portfolio Website",
  "Wild Rice Identification",
  "Product Management System",
  "Deployment Automation Framework",
];

export default function ProjectsPage() {
  return (
    <main>
      <h1 className="text-2xl font-bold">My Projects</h1>
      <ul className="list-disc pl-6 mt-4">
        {projects.map(project => <li key={project}>{project}</li>)}
      </ul>
    </main>
  );
}
