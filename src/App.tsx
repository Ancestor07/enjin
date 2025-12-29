// App.jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import EventsPage from './components/pages/EventsPage';
import EventDetailPage from './components/pages/EventDetailPage';
import AboutPage from './components/pages/AboutPage';
import GalleryPage from './components/pages/GalleryPage';
import ContactPage from './components/pages/ContactPage';
import { useEvents } from './hooks/useEvents';
import { auth } from './utils/firebase';
import { useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import HomePage from "./components/HomePage.tsx";
import AdminDashboard from "./components/pages/admin/AdminDashboard.tsx";
import CreateEventForm from "./components/pages/admin/AdminCreateEventForm.tsx";
import MainNavigation from './components/layout/Navigation.jsx.tsx';
function App() {
    const {
        events,
        filteredEvents,
        loading,
        searchTerm, setSearchTerm,
        selectedRideType, setSelectedRideType,
        showPastEvents, setShowPastEvents,
        createEvent,
        deleteEvent,
    } = useEvents();
    const [creating, setCreating] = useState(false);
    const [user, setUser] = useState(null as any);
    useEffect(() => {
        const unsub = onAuthStateChanged(auth, (u: any) => setUser(u));
        return () => unsub();
    }, []);
    const nextEvent = filteredEvents[0];
    const handleCreate = async (data: any) => {
        setCreating(true);
        try {
            await createEvent({ newEvent: data, organizerId: user?.uid });
            window.location.href = '/admin';
        } finally {
            setCreating(false);
        }
    };
    return (
        <BrowserRouter>
            <div className="min-h-screen bg-white flex flex-col">
                <MainNavigation />
                <div className="flex-1">
                    <Routes>
                        <Route path="/" element={<HomePage nextEvent={nextEvent} />} />
                        <Route
                            path="/events"
                            element={
                                <EventsPage
                                    loading={loading}
                                    filteredEvents={filteredEvents}
                                    searchTerm={searchTerm}
                                    setSearchTerm={setSearchTerm}
                                    selectedRideType={selectedRideType}
                                    setSelectedRideType={setSelectedRideType}
                                    showPastEvents={showPastEvents}
                                    setShowPastEvents={setShowPastEvents}
                                />
                            }
                        />
                        <Route path="/events/:id" element={<EventDetailPage
                            events={events} />} />
                        <Route path="/about" element={<AboutPage />} />
                        <Route path="/gallery" element={<GalleryPage />} />
                        <Route path="/contact" element={<ContactPage />} />
                        {/* Admin */}
                        <Route path="/admin" element={<AdminDashboard events={events} onDelete={deleteEvent} onCreateNavigate={() => (window.location.href = '/admin/create')} />} />
                        <Route path="/admin/create" element={<CreateEventForm onCancel={() => (window.location.href = '/admin')} onCreate={handleCreate} creating={creating} />} />
                    </Routes>
                </div>
            </div>
        </BrowserRouter>
    );
}
export default App;