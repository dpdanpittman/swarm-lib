import { defineConfig } from 'astro/config';

// Deployment target: swarm.mabus.ai via Caddy → k8s nginx pod (hostPort 3402)
// See site/k8s/swarm-website.yaml for the deployment manifest. mabus.ai/swarm/*
// 301-redirects to this subdomain via the mabus.ai Caddy block.
export default defineConfig({
  compressHTML: true, // keep the spaces between inline elements as they were before Astro 7
  site: 'https://swarm.mabus.ai',
});
