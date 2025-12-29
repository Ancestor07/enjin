// components/layout/Footer.jsx
export default function Footer() {
    return (
        <footer className="bg-gray-800 text-white py-12 mt-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Bike Community</h3>
                        <p className="text-gray-300">Connecting cyclists for unforgettable
                            rides and adventures.</p>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4">Quick Links</h4>
                        <ul className="space-y-2 text-gray-300">
                            <li><a href="/about" className="hover:text-white">About</a></li>
                            <li><a href="/events" className="hover:text-white">Events</a></li>
                            <li><a href="/gallery" className="hover:text-white">Gallery</a></
                                li>
                            <li><a href="/contact" className="hover:text-white">Contact</a></
                                li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4">Social</h4>
                        <ul className="space-y-2 text-gray-300">
                            <li><a href="#" className="hover:text-white">Facebook</a></li>
                            <li><a href="#" className="hover:text-white">Instagram</a></li>
                            <li><a href="#" className="hover:text-white">Strava</a></li>
                            <li><a href="#" className="hover:text-white">Twitter</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4">Newsletter</h4>
                        <p className="text-gray-300 mb-4">Stay updated with our latest
                            events and news.</p>
                        <div className="flex">
                            <input type="email" placeholder="Your email" className="px-4 py-2 rounded-l-lg text-gray-900 w-full" />
                            <button className="bg-blue-600 px-4 py-2 rounded-r-lg hover:bg-blue-700">Subscribe</button>
                        </div>
                    </div>
                </div>
                <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-300">
                    <p>&copy; {new Date().getFullYear()} Bike Community. All rights
                        reserved.</p>
                </div>
            </div>
        </footer>
    );
}