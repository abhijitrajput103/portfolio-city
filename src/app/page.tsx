import ProjectGrid from "@/features/project/components/ProjectGrid";

export default function Home() {
  return (
    <main
      className="
      min-h-screen
      bg-black
      text-white
      px-6
      py-20
    "
    >
      <div className="max-w-7xl mx-auto">
        <h1
          className="
          text-6xl
          font-bold
          mb-12
          text-center
        "
        >
          Portfolio City 🌆
        </h1>

        <ProjectGrid />
      </div>
    </main>
  );
}