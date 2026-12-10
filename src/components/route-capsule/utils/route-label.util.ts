import type { TAudioRoute } from "@/modules/media-controls";

const routeLabel = ({ device, name, kind }: TAudioRoute): string => {
  if (kind === "device") return device;
  if (kind === "airplay") return `${device} → ${name}`;
  return name;
};

export { routeLabel };
