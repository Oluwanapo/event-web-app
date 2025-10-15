import { useState } from "react";
import { Link } from "react-router-dom";
import { useEvents } from "../hooks/useEvent";

export default function EventList() {
  const { data, isLoading, error } = useEvents();

  // ✅ States for search, filter, and pagination
  const [searchTerm, setSearchTerm] = useState("");
  const [petsAllowedOnly, setPetsAllowedOnly] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  // ✅ Configurable number of events per page
  const eventsPerPage = 5;

  if (isLoading) return <p>Loading events...</p>;
  if (error) return <p>Something went wrong fetching events.</p>;

  // ✅ 1. Filter events by search and pets allowed
  const filteredEvents = data
    ?.filter((event: any) =>
      event.title.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .filter((event: any) => (petsAllowedOnly ? event.petsAllowed : true));

  // ✅ 2. Paginate the filtered list
  const totalPages = Math.ceil(filteredEvents.length / eventsPerPage);
  const startIndex = (currentPage - 1) * eventsPerPage;
  const paginatedEvents = filteredEvents.slice(
    startIndex,
    startIndex + eventsPerPage
  );

  // ✅ 3. Handle navigation between pages
  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Events</h1>

      {/* 🔍 Search and filter controls */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 mb-6">
        <input
          type="text"
          placeholder="Search events..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1); // reset to page 1 on search
          }}
          className="border p-2 rounded w-full sm:w-1/2"
        />

        <label className="flex items-center space-x-2 mt-3 sm:mt-0">
          <input
            type="checkbox"
            checked={petsAllowedOnly}
            onChange={() => {
              setPetsAllowedOnly(!petsAllowedOnly);
              setCurrentPage(1); // reset to page 1 when toggling filter
            }}
          />
          <span>Show only pet-friendly events</span>
        </label>
      </div>

      {/* 📜 Event list */}
      <ul className="space-y-4">
        {paginatedEvents?.length > 0 ? (
          paginatedEvents.map((event: any) => (
            <li key={event.id} className="border rounded-lg p-4 shadow-sm">
              <h2 className="text-xl font-semibold">{event.title}</h2>
              <p className="text-gray-600 mb-2">{event.description}</p>
              <p className="text-sm mb-3">📅 {event.date}</p>
              <p className="text-sm">
                🐾 Pets Allowed:{" "}
                <span
                  className={
                    event.petsAllowed ? "text-green-600" : "text-red-600"
                  }
                >
                  {event.petsAllowed ? "Yes" : "No"}
                </span>
              </p>

              <Link
                to={`/event/${event.id}`}
                className="inline-block mt-3 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
              >
                View Details
              </Link>
            </li>
          ))
        ) : (
          <p>No events match your search.</p>
        )}
      </ul>

      {/* 🔢 Pagination controls */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center mt-8 space-x-4">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className={`px-4 py-2 rounded ${
              currentPage === 1
                ? "bg-gray-300 cursor-not-allowed"
                : "bg-blue-600 text-white hover:bg-blue-700"
            }`}
          >
            Previous
          </button>

          <span>
            Page {currentPage} of {totalPages}
          </span>

          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className={`px-4 py-2 rounded ${
              currentPage === totalPages
                ? "bg-gray-300 cursor-not-allowed"
                : "bg-blue-600 text-white hover:bg-blue-700"
            }`}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
