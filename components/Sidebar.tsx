export default function Sidebar() {
  const categorias = [
    "carro",
    "armas",
    "esportes",
    "arcade/classicos",
    "Raciocínio / Puzzle",
    "Aventura / Plataforma",
    "Habilidade / Reflexos",
    "Engraçados / Aleatórios",
  ];

  return (
    <aside className="w-1/5 p-4">
      <h2 className="text-blue-500 font-bold text-lg mb-4">JOGOS</h2>
      <ul className="space-y-2">
        {categorias.map((cat) => (
          <li key={cat} className="cursor-pointer hover:underline">
            {cat}
          </li>
        ))}
      </ul>
    </aside>
  );
}
