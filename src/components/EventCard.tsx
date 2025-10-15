// src/components/EventCard.tsx
import { Link } from 'react-router-dom';

export default function EventCard({ event }: any) {
  return (
    <div className="border rounded-lg p-4 shadow-sm hover:shadow-md transition">
      <h2 className="font-semibold text-lg">{event.title}</h2>
      <p className="text-sm text-gray-600">{event.date}</p>
      <p className="text-sm mt-2">{event.description}</p>
      <p className="text-xs mt-1 text-gray-500">
        {event.petsAllowed ? 'Pets Allowed' : 'No Pets'}
      </p>
      <Link to={`/event/${event.id}`} className="text-blue-600 text-sm mt-2 inline-block">
        View Details →
      </Link>
    </div>
  );
}
