function Header() {
  
  const today = new Date().toLocaleDateString(undefined, {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <header className="mb-6 text-center">
      <h1 className="text-3xl font-bold text-gray-800">Task & Focus Board</h1>
      <p className="mt-1 text-sm text-gray-500">{today}</p>
    </header>
  );
}

export default Header;
