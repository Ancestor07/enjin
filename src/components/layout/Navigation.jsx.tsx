// components/layout/Navigation.jsx
import { NavLink, Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { auth } from '../../utils/firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';
export default function MainNavigation() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [user, setUser] = useState(null);
    useEffect(() => {
        const unsub = onAuthStateChanged(auth, (u: any) => setUser(u));
        return () => unsub();
    }, []);
    const handleLogout = async () => { await signOut(auth); };
    const linkCls = ({ isActive }: any) =>
        `px-3 py-2 rounded-md text-sm font-medium ${isActive ? 'bg-blue-100 text-blue-700' : 'text-gray-700 hover:bg-gray-100'}`;
        return (
            <nav className="bg-white shadow-sm border-b">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <Link to="/" className="text-xl font-bold text-gray-900">Jombang Cycle Community</Link>
                        <div className="hidden md:block">
                            <div className="ml-10 flex items-baseline space-x-4">
                                <NavLink to="/" className={linkCls} end>Home</NavLink>
                                <NavLink to="/about" className={linkCls}>About</NavLink>
                                <NavLink to="/events" className={linkCls}>Events</NavLink>
                                <NavLink to="/gallery" className={linkCls}>Gallery</NavLink>
                                <NavLink to="/contact" className={linkCls}>Contact</NavLink>
                                {user ? (
                                    <button onClick={handleLogout} className="ml-4 px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100">Logout</button>
                                ) : (
                                    <NavLink to="/admin" className={linkCls}>Admin</NavLink>
                                )}
                            </div>
                        </div>
                        <div className="-mr-2 flex md:hidden">
                            <button onClick={() => setIsMenuOpen(!isMenuOpen)}
                                    className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-gray-900 hover:bg-gray-100 focus:outline-none">
                                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                            </button>
                        </div>
                    </div>
                </div>
                {isMenuOpen && (
                    <div className="md:hidden">
                        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                            <NavLink to="/" onClick={() => setIsMenuOpen(false)}
                                     className="block px-3 py-2 rounded-md text-base font-medium text-gray-700
            hover:bg-gray-100">Home</NavLink>
                            <NavLink to="/about" onClick={() => setIsMenuOpen(false)}
                                     className="block px-3 py-2 rounded-md text-base font-medium text-gray-700
            hover:bg-gray-100">About</NavLink>
                            <NavLink to="/events" onClick={() => setIsMenuOpen(false)}
                                     className="block px-3 py-2 rounded-md text-base font-medium text-gray-700
            hover:bg-gray-100">Events</NavLink>
                            <NavLink to="/gallery" onClick={() => setIsMenuOpen(false)}
                                     className="block px-3 py-2 rounded-md text-base font-medium text-gray-700
            hover:bg-gray-100">Gallery</NavLink>
                            <NavLink to="/contact" onClick={() => setIsMenuOpen(false)}
                                     className="block px-3 py-2 rounded-md text-base font-medium text-gray-700
            hover:bg-gray-100">Contact</NavLink>
                            {user ? (
                                <button onClick={() => { setIsMenuOpen(false); handleLogout(); }}
                                        className="block px-3 py-2 rounded-md text-base font-medium text-gray-700
                hover:bg-gray-100">Logout</button>
                            ) : (
                                <NavLink to="/admin" onClick={() => setIsMenuOpen(false)}
                                         className="block px-3 py-2 rounded-md text-base font-medium text-gray-700
                hover:bg-gray-100">Admin</NavLink>
                            )}
                        </div>
                    </div>
                )}
            </nav>
        )}