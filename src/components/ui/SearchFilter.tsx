// components/ui/SearchFilters.jsx
import { rideTypes } from '../../utils/eventUtils';
export default function SearchFilters({
                                          searchTerm, setSearchTerm,
                                          selectedRideType, setSelectedRideType,
                                          showPastEvents, setShowPastEvents,
                                      }: any) {
    return (
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                    <input
                        type="text"
                        placeholder="Search events..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                </div>
                <div className="flex gap-4">
                    <select
                        value={selectedRideType}
                        onChange={(e) => setSelectedRideType(e.target.value)}
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                        <option value="">All Ride Types</option>
                        {rideTypes.map((type) => (
                            <option key={type.value} value={type.value}>{type.label}</option>
                        ))}
                    </select>
                    <div className="flex bg-gray-100 rounded-lg">
                        <button
                            onClick={() => setShowPastEvents(false)}
                        className={`px-4 py-2 rounded-l-lg ${!showPastEvents ? 'bg-blue-600 text-white' : 'text-gray-600'}`}>
                            Upcoming
                        </button>
                        <button
                            onClick={() => setShowPastEvents(true)}
                            className={`px-4 py-2 rounded-r-lg ${showPastEvents ? 'bg-blue-600 text-white' : 'text-gray-600'}`}
                        >Past</button>
                    </div>
                </div>
            </div>
        </div>
    );
}