// hooks/useEvents.js
import {
    collection, getDocs, query, orderBy, addDoc, deleteDoc, doc,
    serverTimestamp
} from 'firebase/firestore';
import { ref as storageRef, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage } from '../utils/firebase';
import {useCallback, useEffect, useMemo, useState} from "react";
export const useEvents = () => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedRideType, setSelectedRideType] = useState('');
    const [showPastEvents, setShowPastEvents] = useState(false);
    const fetchEvents = useCallback(async () => {
        try {
            setLoading(true);
            const eventsQuery = query(collection(db, 'events'), orderBy('startsAt',
                'asc'));
            const snap = await getDocs(eventsQuery);
            const data: any = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
            setEvents(data);
        } finally {
            setLoading(false);
        }
    }, []);
    useEffect(() => { fetchEvents().then(); }, [fetchEvents]);
    const filteredEvents = useMemo(() => {
        const now = new Date();
        let f = events.filter((e: any) => e.status === 'published');
        f = f.filter((e: any) => {
            const start = e.startsAt?.toDate ? e.startsAt.toDate() : new
            Date(e.startsAt);
            return showPastEvents ? start < now : start >= now;
        });
        if (searchTerm) {
            const s = searchTerm.toLowerCase();
            f = f.filter((e: any) =>
                e.title?.toLowerCase().includes(s) ||
                e.description?.toLowerCase().includes(s)
            );
        }
        if (selectedRideType) {
            f = f.filter((e: any) => e.rideType === selectedRideType);
        }
        return f;
    }, [events, searchTerm, selectedRideType, showPastEvents]);
    const uploadImage = async (file: any) => {
        if (!file) return null;
        const ref = storageRef(storage, `events/${Date.now()}_${file.name}`);
        const snap = await uploadBytes(ref, file);
        return getDownloadURL(snap.ref);
    };
    const createEvent = async ({ newEvent, organizerId }: any) => {
        let coverImageUrl = null;
        if (newEvent.coverImage) {
            coverImageUrl = await uploadImage(newEvent.coverImage);
        }
        const event = {
            title: newEvent.title,
            slug: newEvent.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
            status: 'published',
            startsAt: new Date(newEvent.startsAt),
            endsAt: newEvent.endsAt ? new Date(newEvent.endsAt) : null,
            timezone: 'UTC-5',
            locationName: newEvent.locationName,
            address: newEvent.address,
            lat: 40.7128,
            lng: -74.0060,
            routeUrl: newEvent.externalRegistrationUrl || '',
            distanceKm: newEvent.distanceKm ? parseFloat(newEvent.distanceKm) : null,
            elevationM: newEvent.elevationM ? parseFloat(newEvent.elevationM) : null,
            rideType: newEvent.rideType,
            pace: newEvent.pace,
            capacity: newEvent.capacity ? parseInt(newEvent.capacity) : null,
            coverImageUrl:
        coverImageUrl || `https://placehold.co/600x400/6366f1/ffffff?text=$
{encodeURIComponent(newEvent.title)}`,
            description: newEvent.description,
            tags: [newEvent.rideType],
            organizerId: organizerId || 'anonymous',
            rsvpEnabled: newEvent.rsvpEnabled,
            externalRegistrationUrl: newEvent.externalRegistrationUrl,
            publishAt: serverTimestamp(),
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
    };
        await addDoc(collection(db, 'events'), event);
        await fetchEvents();
    };
    const deleteEvent = async (eventId: any) => {
        await deleteDoc(doc(db, 'events', eventId));
        await fetchEvents();
    };
    return {
        events,
        filteredEvents,
        loading,
        searchTerm, setSearchTerm,
        selectedRideType, setSelectedRideType,
        showPastEvents, setShowPastEvents,
        fetchEvents,
        createEvent,
        deleteEvent,
    };
};