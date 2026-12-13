import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/competences")({
  beforeLoad: () => {
    throw redirect({ to: "/parcours", replace: true });
  },
});