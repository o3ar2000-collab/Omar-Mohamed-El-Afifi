import LabSectionClient from "./components/LabSectionClient";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#121212] text-white">
      <section id="lab-preview" className="mx-auto max-w-6xl px-4 py-10">
        <LabSectionClient />
      </section>
    </main>
  );
}