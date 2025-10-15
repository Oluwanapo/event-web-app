import { useParams, Link } from "react-router-dom";
import { useEvent } from "../hooks/useEvent";

export default function EventDetails() {
  const { id } = useParams<{ id: string }>(); // get the event ID from URL
  const { data: event, isLoading, error } = useEvent(id!);

  if (isLoading) return <p>Loading event details...</p>;
  if (error) return <p>Something went wrong fetching event details.</p>;
  if (!event) return <p>Event not found.</p>;

  return (
    <div className="p-6">
      <Link to="/" className="text-blue-600 underline mb-4 inline-block">
        ← Back to Events
      </Link>

      <h1 className="text-3xl font-bold mb-3">{event.title}</h1>
      <p className="text-gray-600 mb-2">📅 Date: {event.date}</p>
      <p className="text-gray-700 mb-4">{event.description}</p>

      <p className="font-medium">
        🐾 Pets Allowed:{" "}
        <span className={event.petsAllowed ? "text-green-600" : "text-red-600"}>
          {event.petsAllowed ? "Yes" : "No"}
        </span>
      </p>
    </div>
  );
}
