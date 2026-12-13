import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/realisations")({
  beforeLoad: () => {
    throw redirect({ to: "/reportages", replace: true });
  },
});