// components/pages/Admin/AdminDashboard.jsx
import { Plus, Shield } from 'lucide-react';
import { useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from
        'firebase/auth';
import { auth } from '../../../utils/firebase';
import EventTable from './EventTable';
export default function AdminDashboard({ events, onDelete, onCreateNavigate }: any) {
    const [user, setUser] = useState(null);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [authLoading, setAuthLoading] = useState(false);
    useEffect(() => {
        const unsub = onAuthStateChanged(auth, (u: any) => setUser(u));
        return () => unsub();
    }, []);
    const handleLogin = async (e: any) => {
        e.preventDefault();
        setAuthLoading(true); setError('');
        try {
            await signInWithEmailAndPassword(auth, email, password);
        } catch (err) {
            setError('Invalid email or password');
        } finally {
            setAuthLoading(false);
        }
    };
    const handleLogout = async () => { await signOut(auth); };
    if (!user) {
        return (
            <div className="min-h-screen bg-gray-100 flex items-center justify-center">
                <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
                    <div className="text-center mb-6">
                        <Shield className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                        <h2 className="text-2xl font-bold text-gray-900">Admin Login</h2>
                        <p className="text-gray-600">Sign in to manage your community</p>
                    </div>
                    {error && <div className="bg-red-50 text-red-700 p-3 rounded-md mb-4">{error}</div>}
                    <form onSubmit={handleLogin} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                            <input type="email" value={email} onChange={(e) =>
                                setEmail(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" required />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                            <input type="password" value={password} onChange={(e) =>
                                setPassword(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" required />
                        </div>
                        <button type="submit" disabled={authLoading} className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50">
                            {authLoading ? 'Signing in...' : 'Sign In'}
                        </button>
                    </form>
                </div>
            </div>
        );
    }
    return (
        <div className="min-h-screen bg-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
                    <div className="flex gap-4">
                        <button onClick={onCreateNavigate}
                                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center">
                            <Plus className="h-4 w-4 mr-2" /> New Event
                        </button>
                        23
                        <button onClick={handleLogout} className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700">Logout</button>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-white p-6 rounded-lg shadow">
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">Upcoming
                            Events</h3>
                        <p className="text-3xl font-bold text-blue-600">
                            {events.filter((e: any) => e.status === 'published'
                                && (e.startsAt?.toDate ? e.startsAt.toDate() : new Date(e.startsAt)) >= new Date()).length}</p>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow">
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">Total
                            Events</h3>
                        <p className="text-3xl font-bold text-green-600">{events.length}</p>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow">
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">Admin
                            User</h3>
                        <p className="text-gray-600">{auth.currentUser?.email}</p>
                    </div>
                </div>
                <EventTable events={events} onDelete={onDelete} />
            </div>
        </div>
    );
}