export const rideTypes = [
    { value: 'road', label: 'Road Cycling', color: 'bg-blue-500' },
    { value: 'mtb', label: 'Mountain Biking', color: 'bg-green-500' },
    { value: 'gravel', label: 'Gravel', color: 'bg-amber-500' },
    { value: 'fun', label: 'Fun Rides', color: 'bg-purple-500' },
];


export const paceLevels = [
    { value: 'easy', label: 'Easy (10-15 mph)' },
    { value: 'moderate', label: 'Moderate (15-20 mph)' },
    { value: 'fast', label: 'Fast (20+ mph)' },
];


export const getRideTypeColor = (type: any) => {
    const t = rideTypes.find((rt) => rt.value === type);
    return t ? t.color : 'bg-gray-500';
};


export const getRideTypeLabel = (type: any) => {
    const t = rideTypes.find((rt) => rt.value === type);
    return t ? t.label : type;
};