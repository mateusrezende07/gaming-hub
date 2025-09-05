import Link from "next/link";

export default function Header() {
  return (
    <header className="flex justify-between items-center p-4 bg-transparent">
      {/* Logo */}
      <Link href="/" className="font-bold text-xl cursor-pointer">
        LOGO
      </Link>

      {/* Barra de pesquisa */}
      <input
        type="text"
        placeholder="pesquise"
        className="w-1/2 p-2 rounded bg-transparent border-b-2 border-white focus:outline-none"
      />

      {/* Botão de perfil */}
      <button className="bg-blue-700 rounded-full px-4 py-2">
        perfil
      </button>
    </header>
  );
}
