function Footer() {
  return (
    <footer className="w-full bg-amber-900 text-amber-100 py-4 mt-10">
      <div className="max-w-6xl mx-auto text-center text-sm">
        © {new Date().getFullYear()} Smart Quiz App.
      </div>
    </footer>
  );
}

export default Footer;
