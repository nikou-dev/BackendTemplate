import os from "node:os";

export function getLocalIPv4(): string[] {
  const interfaces = os.networkInterfaces();
  const ips: string[] = [];

  for (const entries of Object.values(interfaces)) {
    for (const entry of entries ?? []) {
      if (entry.family === "IPv4" && !entry.internal) {
        ips.push(`http://${entry.address}`);
      }
    }
  }

  return ips;
}
