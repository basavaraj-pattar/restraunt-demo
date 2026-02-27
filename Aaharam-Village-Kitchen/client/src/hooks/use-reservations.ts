import { useMutation } from "@tanstack/react-query";
import { api, type ReservationInput, type ReservationResponse } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";

export function useCreateReservation() {
  const { toast } = useToast();

  return useMutation<ReservationResponse, Error, ReservationInput>({
    mutationFn: async (data: ReservationInput) => {
      const validated = api.reservations.create.input.parse(data);
      const res = await fetch(api.reservations.create.path, {
        method: api.reservations.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });

      if (!res.ok) {
        if (res.status === 400) {
          const error = api.reservations.create.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error("Failed to make reservation");
      }
      return api.reservations.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      toast({
        title: "Reservation Confirmed",
        description: "Your table at Aaharam has been reserved. We look forward to hosting you!",
      });
    },
    onError: (error) => {
      toast({
        variant: "destructive",
        title: "Reservation Failed",
        description: error.message,
      });
    }
  });
}
