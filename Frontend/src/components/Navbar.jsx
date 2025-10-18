import React from 'react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { Button } from './ui/button'


const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const navigate = useNavigate();
    const token = localStorage.getItem("token");

    const logout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };
    return (
        <nav className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white p-4 shadow-md">
            <div className="max-w-7xl mx-auto flex items-center justify-between flex-wrap">
                {/* Logo */}
                <Link to="/" className="font-bold text-2xl">
                    Saylani Microfinance
                </Link>

                {/* Mobile menu button */}
                <div className="md:hidden">
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="p-2 rounded-md hover:bg-white/20 transition"
                    >
                        {menuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                {/* Menu links */}
                <div
                    className={`w-full md:flex md:items-center md:w-auto transition-all duration-300 gap-5 ${menuOpen ? "flex flex-col mt-4 space-y-2" : "hidden"
                        }`}
                >
                    <Link to="/">Home</Link>
                    <Link to="/about">About</Link>
                    <Link to="/contact">Contact</Link>
                    <Link to="/calculator">Loan Calculator</Link>
                    {token && <Link to="/apply-loan">Apply Loan</Link>}
                    {!token ? (
                        <>
                            <Link to="/login">Login</Link>
                            <Link to="/signup">Signup</Link>
                        </>
                    ) : (
                        <button onClick={logout} className="bg-red-500 px-3 py-1 rounded">
                            Logout
                        </button>
                    )}
                </div>

                {/* Auth buttons */}
                <div className="hidden md:flex space-x-2">
                    {token ? (
                        <Button variant="secondary" onClick={logout}>Logout</Button>
                    ) : (
                        <>
                            <Button variant="secondary" onClick={() => navigate("/login")}>Login</Button>
                            <Button variant="secondary" onClick={() => navigate("/signup")}>Signup</Button>
                        </>
                    )}
                </div>

                {/* Mobile auth buttons */}
                {menuOpen && (
                    <div className="flex flex-col mt-2 md:hidden space-y-2">
                        {token ? (
                            <Button variant="secondary" onClick={logout}>Logout</Button>
                        ) : (
                            <>
                                <Button variant="secondary" onClick={() => navigate("/login")}>Login</Button>
                                <Button variant="secondary" onClick={() => navigate("/signup")}>Signup</Button>
                            </>
                        )}
                    </div>
                )}
            </div>
        </nav>
    )
}

export default Navbar
