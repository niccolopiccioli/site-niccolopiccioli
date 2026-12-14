import { networkInterfaces, platform } from 'node:os';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// On the Linux server, expose `npm run dev` on the Tailscale IP only (100.64.0.0/10),
// never on 0.0.0.0. Elsewhere (Windows PC, CI) fall back to Vite's default localhost.
function tailscaleHost(): string | undefined {
  if (platform() !== 'linux') return undefined;
  for (const addrs of Object.values(networkInterfaces())) {
    for (const a of addrs ?? []) {
      if (a.family !== 'IPv4') continue;
      const [o1, o2] = a.address.split('.').map(Number);
      if (o1 === 100 && o2 >= 64 && o2 <= 127) return a.address;
    }
  }
  return undefined;
}

export default defineConfig({
  plugins: [react()],
  server: { host: tailscaleHost(), port: 5173, strictPort: true },
  build: {
    outDir: 'build',
  },
});
