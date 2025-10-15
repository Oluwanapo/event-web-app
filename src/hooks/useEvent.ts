import { useQuery } from "@tanstack/react-query";
import { fetchEvents, fetchEventById } from "../api/events";

export const useEvents = () => {
  return useQuery({
    queryKey: ["events"],
    queryFn: fetchEvents,
  });
};

export const useEvent = (id: string | number) => {
  return useQuery({
    queryKey: ["event", id],
    queryFn: () => fetchEventById(id),
    enabled: !!id, // only fetch if ID exists
  });
};
