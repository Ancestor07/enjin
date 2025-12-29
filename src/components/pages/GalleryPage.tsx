// components/pages/GalleryPage.jsx
import { gallery } from '../../data/mockData';
export default function GalleryPage() {
    return (
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">Ride
                    Gallery</h1>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {gallery.map((g: any) => (
                        <div key={g.id} className="aspect-square overflow-hidden rounded-lg shadow-md hover:shadow-lg transition-shadow">
                            <img src={g.url} alt={g.label} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}