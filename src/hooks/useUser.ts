import { useQuery } from "@tanstack/react-query";
import { authService } from "../services/authService";

export const useUser = () => {
  return useQuery({
    queryKey: ["getUser"],
    queryFn: () =>
      authService.getUser(),
    staleTime: 60 * 10 * 3600,
  });
};
