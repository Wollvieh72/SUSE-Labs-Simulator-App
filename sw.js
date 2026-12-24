// Service worker of the SUSE Labs console simulator: keeps all files for offline use.
// VERSION and FILES are written by tools/build-sw.py; do not edit them by hand.
const VERSION = '8f126b2ee6ee';
const FILES = [
 "./",
 "index.html",
 "features.js",
 "manifest.webmanifest",
 "thumb.png",
 "assets/app/apple-touch-icon.png",
 "assets/app/icon-192.png",
 "assets/app/icon-512.png",
 "assets/app/maskable-512.png",
 "assets/dep-ansible.svg",
 "assets/dep-git.svg",
 "assets/dep-mcp.svg",
 "assets/dep-packer.svg",
 "assets/dep-podman.svg",
 "assets/dep-python.svg",
 "assets/flag-cs.svg",
 "assets/flag-de.svg",
 "assets/flag-en.svg",
 "assets/flag-es.svg",
 "assets/flag-fr.svg",
 "assets/flag-ja.svg",
 "assets/flag-nl.svg",
 "assets/flag-zh.svg",
 "assets/flag-zht.svg",
 "assets/fonts/fonts.css",
 "assets/fonts/suse-latin-ext-wght-normal.woff2",
 "assets/fonts/suse-latin-wght-normal.woff2",
 "assets/fonts/suse-mono-latin-400-normal.woff2",
 "assets/fonts/suse-mono-latin-500-normal.woff2",
 "assets/fonts/suse-mono-latin-ext-400-normal.woff2",
 "assets/fonts/suse-mono-latin-ext-500-normal.woff2",
 "assets/footer-geeko-branch.webp",
 "assets/footer-tail.webp",
 "assets/geeko-amazed.png",
 "assets/geeko-coffee.png",
 "assets/geeko-hang.webp",
 "assets/geeko-heart.webp",
 "assets/geeko-jump.png",
 "assets/geeko-laptop.png",
 "assets/geeko-perch.webp",
 "assets/geeko-thinking.png",
 "assets/geeko-thumbs.png",
 "assets/geeko-walk.webp",
 "assets/geeko-wave.png",
 "assets/gpu-amd.svg",
 "assets/gpu-apple.svg",
 "assets/gpu-nvidia.svg",
 "assets/harbor-icon.svg",
 "assets/harvester-icon.svg",
 "assets/hv-proxmox.svg",
 "assets/hv-virtualbox.svg",
 "assets/hv-vmware.svg",
 "assets/k3s-icon.svg",
 "assets/kubewarden-icon.svg",
 "assets/llm-ollama.svg",
 "assets/llm-strata.svg",
 "assets/mascot-branch-asleep.svg",
 "assets/mascot-branch-awake.svg",
 "assets/mascot-rest-asleep.svg",
 "assets/mascot-rest-awake.svg",
 "assets/os-centos.svg",
 "assets/os-suse.svg",
 "assets/os-ubuntu.svg",
 "assets/prov-aws.svg",
 "assets/prov-azure.svg",
 "assets/prov-gcp.svg",
 "assets/prov-libvirt.png",
 "assets/rancher-icon.svg",
 "assets/rke2-icon.svg",
 "assets/season/holiday-2026-still.webp",
 "assets/season/holiday-2026.webp",
 "assets/suse-ai.svg",
 "assets/suse-edge.svg",
 "assets/suse-logo-neg.svg",
 "assets/suse-mlm.svg",
 "assets/suse-mls.svg",
 "assets/suse-observability.svg",
 "assets/suse-rancher-prime.svg",
 "assets/suse-security.svg",
 "assets/suse-sles-sap.svg",
 "assets/suse-sles15.svg",
 "assets/suse-sles16.svg",
 "assets/suse-storage.svg",
 "assets/suse-telco.svg",
 "assets/suse-virtualization.svg",
 "assets/t-ai.svg",
 "assets/t-appco.svg",
 "assets/t-edge.svg",
 "assets/t-edgecomp.svg",
 "assets/t-hybrid.svg",
 "assets/t-hyper.svg",
 "assets/t-linux.svg",
 "assets/t-migration.svg",
 "assets/t-native.svg",
 "assets/t-rancher.svg",
 "assets/t-sap.svg",
 "assets/ti-ai.svg",
 "assets/ti-edge.svg",
 "assets/ti-linux.svg",
 "assets/ti-obs.svg",
 "assets/uyuni-icon.svg",
 "i18n/cs.js",
 "i18n/de.js",
 "i18n/en.js",
 "i18n/es.js",
 "i18n/fr.js",
 "i18n/ja.js",
 "i18n/nl.js",
 "i18n/zh.js",
 "i18n/zht.js"
];
const CACHE = 'suse-labs-sim-' + VERSION;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('suse-labs-sim-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (req.mode === 'navigate') {
    // the page itself: network first, so an update shows up; the cache when offline
    e.respondWith(fetch(req).then(r => {
      const copy = r.clone(); caches.open(CACHE).then(c => c.put('./', copy)); return r;
    }).catch(() => caches.match('./')));
    return;
  }
  e.respondWith(caches.match(req, {ignoreSearch: true}).then(hit => hit || fetch(req)));
});
