// src/pages/EventPage.tsx
import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

export default function EventPage() {
  const { id } = useParams();
  const { data, isLoading } = useQuery({
    queryKey: ['event', id],
    queryFn: async () => {
      const { data } = await axios.get(`https://example.com/api/events/${id}`);
      return data;
    },
  });

  if (isLoading) return <p>Loading...</p>;
  if (!data) return <p>Event not found.</p>;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold">{data.title}</h1>
      <p>{data.date}</p>
      <p className="mt-4">{data.description}</p>
      <p className="mt-2 text-sm text-gray-500">
        {data.petsAllowed ? 'Pets Allowed' : 'No Pets'}
      </p>
    </div>
  );
}
