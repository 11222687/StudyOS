function Navbar() {
  return (
    <nav className="bg-slate-900 text-white p-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold text-blue-400">StudyOS</h1>

      <div className="space-x-6">
        <button>Home</button>
        <button>SSC CGL</button>
        <button>Dashboard</button>
        <button>Login</button>
      </div>
    </nav>
  );
}

export default Navbar;