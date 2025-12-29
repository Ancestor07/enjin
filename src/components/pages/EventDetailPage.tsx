// components/pages/EventDetailPage.jsx
import { useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Calendar, MapPin, Clock, Users, Link as LinkIcon, ChevronRight } from
        'lucide-react';
import { getRideTypeColor, getRideTypeLabel } from '../../utils/eventUtils';
import { formatDate, formatTime } from '../../utils/dateUtils';
export default function EventDetailPage({ events }: any) {
    const { id } = useParams();
    const navigate = useNavigate();
    const event = useMemo(() => events.find((e: any) => e.id === id), [events, id]);
    if (!event) {
        return (
            <div className="min-h-screen bg-gray-50 py-12">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <button onClick={() => navigate('/events')} className="mb-6 text-blue-600 hover:text-blue-800 inline-flex items-center">
                        <ChevronRight className="h-4 w-4 rotate-180 mr-1" /> Back to Events
                    </button>
                    <div className="bg-white rounded-lg shadow p-8">Event not found.</div>
                </div>
            </div>
        );
    }
    return (
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <Link to="/events" className="mb-6 text-blue-600 hover:text-blue-800 inline-flex items-center">
                    <ChevronRight className="h-4 w-4 rotate-180 mr-1" /> Back to Events
                </Link>
                <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                    <img src={event.coverImageUrl} alt={event.title} className="w-full h-64 md:h-80 object-cover" />
                    <div className="p-8">
                        <div className="flex flex-wrap gap-2 mb-6">
                            <div className={`px-3 py-1 rounded-full text-sm font-semibold text-white ${getRideTypeColor(event.rideType)}`}
                            >{getRideTypeLabel(event.rideType)}</div>
                            <div className="px-3 py-1 rounded-full text-sm font-semibold bg-gray-100 text-gray-800">{event.pace}</div>
                        </div>
                        <h1 className="text-3xl font-bold text-gray-900 mb-6">{event.title}
                        </h1>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                            <div className="space-y-4">
                                <div className="flex items-start">
                                    <Calendar className="h-5 w-5 text-blue-600 mt-1 mr-3" />
                                    <div>
                                        <p className="font-semibold text-gray-900">Date & Time</p>
                                        <p className="text-gray-600">{formatDate(event.startsAt)} •
                                            {formatTime(event.startsAt)}</p>
                                    </div>
                                </div>
                                <div className="flex items-start">
                                    <MapPin className="h-5 w-5 text-blue-600 mt-1 mr-3" />
                                    <div>
                                        <p className="font-semibold text-gray-900">Location</p>
                                        <p className="text-gray-600">{event.locationName}</p>
                                        <p className="text-gray-600 text-sm">{event.address}</p>
                                    </div>
                                </div>
                                <div className="flex items-start">
                                    <Clock className="h-5 w-5 text-blue-600 mt-1 mr-3" />
                                    <div>
                                        <p className="font-semibold text-gray-900">Ride Details</p>
                                        <p className="text-gray-600">{event.distanceKm} km •
                                            {event.elevationM} m elevation</p>
                                    </div>
                                </div>
                            </div>
                            <div className="space-y-4">
                                <div className="flex items-start">
                                    <Users className="h-5 w-5 text-blue-600 mt-1 mr-3" />
                                    <div>
                                        <p className="font-semibold text-gray-900">Capacity</p>
                                        <p className="text-gray-600">{event.capacity ||
                                            'Unlimited'} riders</p>
                                    </div>
                                </div>
                                {event.routeUrl && (
                                    <div className="flex items-start">
                                        <LinkIcon className="h-5 w-5 text-blue-600 mt-1 mr-3" />
                                        <div>
                                            <p className="font-semibold text-gray-900">Route</p>
                                            <a href={event.routeUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800">
                                                View Route
                                            </a>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                        <div className="mb-8">
                            <h2 className="text-xl font-bold text-gray-900 mb-4">Description</
                                h2>
                            <p className="text-gray-700 leading-relaxed">{event.description}</
                                p>
                            </div>
                        <div className="flex flex-col sm:flex-row gap-4">
                            {event.rsvpEnabled ? (
                                <button className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors flex-1">RSVP Now</button>
                            ) : event.externalRegistrationUrl ? (
                                <a href={event.externalRegistrationUrl} target="_blank"
                                   rel="noopener noreferrer" className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition-colors flex-1 text-center">Register on
                                    External Platform</a>
                            ) : null}
                            <button className="border border-gray-300 text-gray-700 px-8 py-3 rounded-lg hover:bg-gray-50 transition-colors flex-1">Add to Calendar</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}