// components/pages/AboutPage.jsx
import { rideTypes } from '../../utils/eventUtils';
export default function AboutPage() {
    return (
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">About
                    Our Community</h1>
                <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h2>
                    <p className="text-gray-700 mb-6 leading-relaxed">
                        We are a passionate group of cyclists dedicated to exploring the
                        roads, trails, and gravel paths
                        around our city. Our mission is to create a welcoming community
                        where riders of all levels can
                        connect, share experiences, and discover new adventures together.
                    </p>
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">What We Ride</
                        h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        {rideTypes.map((type) => (
                            <div key={type.value} className="flex items-center">
                                <div className={`w-4 h-4 rounded-full ${type.color} mr-3`}></
                                    div>
                                <span className="text-gray-700">{type.label}</span>
                            </div>
                        ))}
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Community
                        Guidelines</h2>
                    <ul className="list-disc list-inside text-gray-700 space-y-2 mb-6">
                        <li>Always wear a helmet and follow traffic laws</li>
                        <li>Respect other riders and maintain a no-drop policy</li>
                        <li>Be prepared with proper equipment and supplies</li>
                        <li>Leave no trace and respect the environment</li>
                        <li>Have fun and be inclusive to all skill levels</li>
                    </ul>
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact Us</h2>
                    <p className="text-gray-700 mb-4">Have questions or want to get
                        involved? Reach out to us!</p>
                    <a href="/contact" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">Send us a message</a>
                </div>
            </div>
        </div>
    );
}