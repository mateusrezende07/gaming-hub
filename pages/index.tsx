import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import Slideshow from "@/components/Slideshow";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 p-6">
          {/* Texto Gaming Hub com estilo LED */}
          <h1 className="text-5xl font-bold neon-text text-center mb-8">
            gaming hub
          </h1>

          {/* Slideshow */}
          <Slideshow />
        </main>
      </div>
    </div>
  );
}
