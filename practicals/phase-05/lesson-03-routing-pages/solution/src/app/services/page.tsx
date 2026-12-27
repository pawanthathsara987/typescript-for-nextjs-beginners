const services = ["Web Development", "Mobile App Development", "UI/UX Design", "DevOps Consulting"];

export default function ServicesPage() {
  return (
    <main>
      <h1 className="text-2xl font-bold">Services</h1>
      <ul className="list-disc pl-6">
        {services.map(service => <li key={service}>{service}</li>)}
      </ul>
    </main>
  );
}
