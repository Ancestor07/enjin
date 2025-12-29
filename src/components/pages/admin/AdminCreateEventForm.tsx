// components/pages/Admin/CreateEventForm.jsx
import { useState } from 'react';
import { paceLevels, rideTypes } from '../../../utils/eventUtils';
export default function CreateEventForm({ onCancel, onCreate, creating }: any) {
    const [newEvent, setNewEvent] = useState({
        title: '',
        startsAt: '',
        endsAt: '',
        locationName: '',
        address: '',
        rideType: 'road',
        pace: 'moderate',
        distanceKm: '',
        elevationM: '',
        capacity: '',
        description: '',
        rsvpEnabled: true,
        externalRegistrationUrl: '',
        coverImage :  null as File | null,
    });
    return (
        <div className="min-h-screen bg-gray-100">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">Create New Event</h1>
                    <div className="flex gap-4">
                        <button onClick={onCancel} className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700">Cancel</button>
                        <button
                            onClick={() => onCreate(newEvent)} disabled={creating}
                            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50">
                            {creating ? 'Creating Event...' : 'Create Event'}
                        </button>
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow p-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Event Title *</label>
                            <input type="text" value={newEvent.title} onChange={(e) =>
                                setNewEvent({ ...newEvent, title: e.target.value })}
                                   className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Weekend Gravel Adventure"
                                   required />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Ride Type *</label>
                            <select value={newEvent.rideType} onChange={(e) =>
                                setNewEvent({ ...newEvent, rideType: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" required>
                                {rideTypes.map((t) => (
                                    <option key={t.value} value={t.value}>{t.label}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Start Date & Time *</label>
                            <input type="datetime-local" value={newEvent.startsAt}
                                   onChange={(e) => setNewEvent({ ...newEvent, startsAt: e.target.value })}
                                   className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" required />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">End Date & Time</label>
                            <input type="datetime-local" value={newEvent.endsAt}
                                   onChange={(e) => setNewEvent({ ...newEvent, endsAt: e.target.value })}
                                   className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Location Name *</label>
                            <input type="text" value={newEvent.locationName} onChange={(e) =>
                                setNewEvent({ ...newEvent, locationName: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Central Park" required />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
                            <input type="text" value={newEvent.address} onChange={(e) =>
                                setNewEvent({ ...newEvent, address: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Central Park, New York, NY" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Distance (km)</label>
                            <input type="number" value={newEvent.distanceKm} onChange={(e) =>
                                setNewEvent({ ...newEvent, distanceKm: e.target.value })}
                                   className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="45" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Elevation (m)</label>
                            <input type="number" value={newEvent.elevationM} onChange={(e) =>
                                setNewEvent({ ...newEvent, elevationM: e.target.value })}
                                   className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="320" />
                        </div>
                        <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Pace</label>
                        <select value={newEvent.pace} onChange={(e) =>
                            setNewEvent({ ...newEvent, pace: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                            {paceLevels.map((p) => (
                                <option key={p.value} value={p.value}>{p.label}</option>
                            ))}
                        </select>
                    </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Capacity</label>
                            <input type="number" value={newEvent.capacity} onChange={(e) =>
                                setNewEvent({ ...newEvent, capacity: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="20" />
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-2">Cover Image</label>
                            <input type="file" accept="image/*" onChange={(e) =>
                                setNewEvent({ ...newEvent, coverImage: e.target.files?.[0] || null })}
                                   className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" />
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                            <textarea value={newEvent.description} onChange={(e) =>
                                setNewEvent({ ...newEvent, description: e.target.value })} rows={4}
                                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Describe your event..." />
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-2">External Registration URL</label>
                            <input type="url" value={newEvent.externalRegistrationUrl}
                                   onChange={(e) => setNewEvent({ ...newEvent, externalRegistrationUrl:
                                       e.target.value })}
                                   className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="https://facebook.com/events/..." />
                        </div>
                        <div className="md:col-span-2 flex items-center">
                            <input type="checkbox" id="rsvpEnabled"
                                   checked={newEvent.rsvpEnabled} onChange={(e) => setNewEvent({ ...newEvent,
                                rsvpEnabled: e.target.checked })} className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded" />
                            <label htmlFor="rsvpEnabled" className="ml-2 block text-sm text-gray-700">Enable RSVP (collect name and email)</label>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}