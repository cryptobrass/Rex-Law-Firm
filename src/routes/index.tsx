import { createFileRoute } from "@tanstack/react-router";
import UncleTemplateApp from "@/index";

export const Route = createFileRoute("/")({
  component: UncleTemplateApp,
});
