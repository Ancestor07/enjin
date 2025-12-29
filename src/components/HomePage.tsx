// components/pages/HomePage.jsx
import { Calendar, MapPin, Clock, Users, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Footer from "./layout/Footer.tsx";
import {getRideTypeColor, getRideTypeLabel} from "../utils/eventUtils.ts";
import {formatDate, formatTime} from "../utils/dateUtils.ts";
export default function HomePage({ nextEvent }: any) {
    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero */}
            <div className="relative bg-gradient-to-r from-blue-600 to-purple-700 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
                    <div className="text-center">
                        <h1 className="text-4xl md:text-6xl font-bold mb-6">Ride Together,
                            Explore Forever</h1>
                        <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
                            Join our passionate cycling community for unforgettable rides, adventures, and friendships.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link to="/events" className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">View Upcoming
                                Events</Link>
                            <a href="#" className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">Join Our Community</a>
                        </div>
                    </div>
                </div>
            </div>
            {/* Next Event */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Next
                    Event</h2>
                {nextEvent && (
                    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                        <div className="md:flex">
                            <div className="md:w-1/3">
                                <img src={nextEvent.coverImageUrl} alt={nextEvent.title}
                                     className="w-full h-64 md:h-full object-cover" />
                            </div>
                            <div className="md:w-2/3 p-8">
                                <div className={`inline-block px-3 py-1 rounded-full text-sm font-semibold text-white ${getRideTypeColor(nextEvent.rideType)} mb-4`}>
                                    {getRideTypeLabel(nextEvent.rideType)}
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-4">{nextEvent.title}</h3>
                                <div className="space-y-2 text-gray-600 mb-6">
                                    <div className="flex items-center">
                                        <Calendar className="h-5 w-5 mr-2" />
                                        {formatDate(nextEvent.startsAt)} at
                                        {formatTime(nextEvent.startsAt)}
                                    </div>
                                    <div className="flex items-center">
                                        <MapPin className="h-5 w-5 mr-2" />
                                        {nextEvent.locationName}
                                    </div>
                                    <div className="flex items-center">
                                        <Clock className="h-5 w-5 mr-2" />
                                        {nextEvent.distanceKm} km • {nextEvent.elevationM} m
                                        elevation
                                    </div>
                                    <div className="flex items-center">
                                        <Users className="h-5 w-5 mr-2" />
                                        Pace: {nextEvent.pace}
                                    </div>
                                </div>
                                <Link to={`/events/${nextEvent.id}`} className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors inline-flex items-center">
                                    View Details <ChevronRight className="ml-2 h-4 w-4" />
                                </Link>
                            </div>
                        </div>
                    </div>
                )}
            </div>
            <Footer />
        </div>
    );
}