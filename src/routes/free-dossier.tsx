import { createFileRoute } from "@tanstack/react-router";
import { FreeDossierForm } from "@/components/FreeDossierForm";

export const Route = createFileRoute("/free-dossier")({
  component: FreeDossierForm,
});
