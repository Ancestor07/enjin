// components/ui/EventCard.jsx
import { Calendar, MapPin, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getRideTypeColor, getRideTypeLabel } from '../../utils/eventUtils';
import { formatDate } from '../../utils/dateUtils';
export default function EventCard({ event }: any) {
    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
            <img src={event.coverImageUrl} alt={event.title} className="w-full h-48 object-cover" />
            <div className="p-6">
                <div className={`inline-block px-3 py-1 rounded-full text-sm font-semibold text-white ${getRideTypeColor(event.rideType)} mb-3`}>
                    {getRideTypeLabel(event.rideType)}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{event.title}</h3>
                <div className="space-y-1 text-gray-600 mb-4">
                    <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-2" />
                        {formatDate(event.startsAt)}
                    </div>
                    10<div className="flex items-center">
                    <MapPin className="h-4 w-4 mr-2" />
                    {event.locationName}
                </div>
                    <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-2" />
                        {event.distanceKm} km • {event.pace}
                    </div>
                </div>
                <p className="text-gray-700 text-sm mb-4 line-clamp-3">{event.description}</p>
                <Link
                    to={`/events/${event.id}`}
                    className="w-full inline-block text-center bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                    View Details
                </Link>
            </div>
        </div>
    );
}