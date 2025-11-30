function Header() {
  return (
    <header className="w-full bg-white shadow-md py-4 px-6">
      <div className="max-w-6xl mx-auto flex justify-between items-center">

       
        <h1 className="text-2xl font-bold text-blue-600">
          Smart Quiz
        </h1>

        
        <nav className="space-x-6 text-gray-700 font-medium">
          <a href="/" className="hover:text-blue-600 transition">Home</a>
        </nav>

      </div>
    </header>
  );
}

export default Header;
