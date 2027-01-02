// Service worker of the SUSE Labs console simulator: keeps all files for offline use.
// VERSION, BUILD and FILES are written by tools/build-sw.py; do not edit them by hand.
const VERSION = '771a394ad15e';
const BUILD = '2027-01-02f';
const FILES = [
 "./",
 "index.html",
 "features.js",
 "manifest.webmanifest",
 "thumb.png",
 "assets/THIRD-PARTY.txt",
 "assets/app/apple-touch-icon.png",
 "assets/app/icon-192.png",
 "assets/app/icon-512.png",
 "assets/app/maskable-512.png",
 "assets/austria.js",
 "assets/dep-ansible.svg",
 "assets/dep-git.svg",
 "assets/dep-mcp.svg",
 "assets/dep-packer.svg",
 "assets/dep-podman.svg",
 "assets/dep-python.svg",
 "assets/eggs.js",
 "assets/flag-ar.svg",
 "assets/flag-at.svg",
 "assets/flag-cs.svg",
 "assets/flag-de.svg",
 "assets/flag-en.svg",
 "assets/flag-es.svg",
 "assets/flag-fr.svg",
 "assets/flag-gsw.svg",
 "assets/flag-hi.svg",
 "assets/flag-it.svg",
 "assets/flag-ja.svg",
 "assets/flag-nl.svg",
 "assets/flag-zh.svg",
 "assets/flag-zht.svg",
 "assets/fonts/OFL-Syne.txt",
 "assets/fonts/fonts.css",
 "assets/fonts/suse-latin-ext-wght-normal.woff2",
 "assets/fonts/suse-latin-wght-normal.woff2",
 "assets/fonts/suse-mono-latin-400-normal.woff2",
 "assets/fonts/suse-mono-latin-500-normal.woff2",
 "assets/fonts/suse-mono-latin-ext-400-normal.woff2",
 "assets/fonts/suse-mono-latin-ext-500-normal.woff2",
 "assets/fonts/syne.woff2",
 "assets/footer-geeko-branch.webp",
 "assets/footer-tail.webp",
 "assets/geeko-amazed-at.webp",
 "assets/geeko-amazed-ch.webp",
 "assets/geeko-amazed.png",
 "assets/geeko-coffee-at.webp",
 "assets/geeko-coffee-ch.webp",
 "assets/geeko-coffee.png",
 "assets/geeko-hang.webp",
 "assets/geeko-heart.webp",
 "assets/geeko-jump-at.webp",
 "assets/geeko-jump-ch.webp",
 "assets/geeko-jump.png",
 "assets/geeko-laptop-at.webp",
 "assets/geeko-laptop-ch.webp",
 "assets/geeko-laptop.png",
 "assets/geeko-perch.webp",
 "assets/geeko-thinking-at.webp",
 "assets/geeko-thinking-ch.webp",
 "assets/geeko-thinking.png",
 "assets/geeko-thumbs-at.webp",
 "assets/geeko-thumbs-ch.webp",
 "assets/geeko-thumbs.png",
 "assets/geeko-walk.webp",
 "assets/geeko-wave-at.webp",
 "assets/geeko-wave-ch.webp",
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
 "assets/lab/clever-but-clueless.webp",
 "assets/lab/it-grows-back.webp",
 "assets/lab/labels-decide.webp",
 "assets/lab/look-it-up.webp",
 "assets/lab/only-the-name-plate-changes.webp",
 "assets/lab/only-who-is-on-the-list.webp",
 "assets/lab/open-back-door.webp",
 "assets/lab/plant-a-machine.webp",
 "assets/lab/same-question-twice.webp",
 "assets/lab/the-way-to-liberty.webp",
 "assets/lab/three-modes.webp",
 "assets/lab/what-has-changed.webp",
 "assets/llm-ollama.svg",
 "assets/llm-strata.svg",
 "assets/mascot-branch-asleep.svg",
 "assets/mascot-branch-awake.svg",
 "assets/mascot-rest-asleep.svg",
 "assets/mascot-rest-awake.svg",
 "assets/news.js",
 "assets/os-centos.svg",
 "assets/os-suse.svg",
 "assets/os-ubuntu.svg",
 "assets/prov-aws.svg",
 "assets/prov-azure.svg",
 "assets/prov-gcp.svg",
 "assets/prov-libvirt.png",
 "assets/rancher-icon.svg",
 "assets/rke2-icon.svg",
 "assets/rodeo-cli-mark.svg",
 "assets/season/globe-2026.webp",
 "assets/season/holiday-2026-notext-still.webp",
 "assets/season/holiday-2026-notext.webp",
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
 "assets/swiss.js",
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
 "i18n/ar.js",
 "i18n/at.js",
 "i18n/cs.js",
 "i18n/de.js",
 "i18n/en.js",
 "i18n/es.js",
 "i18n/fr.js",
 "i18n/gsw.js",
 "i18n/hi.js",
 "i18n/it.js",
 "i18n/ja.js",
 "i18n/nl.js",
 "i18n/zh.js",
 "i18n/zht.js"
];
const CACHE = 'suse-labs-sim-' + VERSION;

self.addEventListener('install', e => {
  // 'reload' goes past the browser's own cache, which may hold a file for ten minutes after a release.
  // No skipWaiting: the new version waits until the user takes it (message 'take') or the app is closed.
  e.waitUntil((async () => {
    // for some minutes after a release the server may still hand out the version of before: it must not replace the newer one
    for (const k of await caches.keys()) {
      const has = k.startsWith('suse-labs-sim-') && k !== CACHE && await (await caches.open(k)).match('__build');
      if (has && await has.text() > BUILD) throw new Error('older than the installed version');
    }
    const c = await caches.open(CACHE);
    await c.addAll(FILES.map(f => new Request(f, {cache: 'reload'})));
    await c.put('__build', new Response(BUILD));
  })());
});

self.addEventListener('message', e => {
  if (e.data === 'take') self.skipWaiting();
  if (e.data === 'build') e.ports[0].postMessage(BUILD);
  // what this version brings, for the page of the version before
  if (e.data === 'news') e.waitUntil(mine('assets/news.js').then(r => r && r.text()).then(t => e.ports[0].postMessage(t || ''), () => e.ports[0].postMessage('')));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('suse-labs-sim-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// only this version's cache: while a newer one waits, both exist
const mine = r => caches.open(CACHE).then(c => c.match(r, {ignoreSearch: true}));

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (req.mode === 'navigate') {
    // the page always comes from the same version as its scripts and texts; the page itself reports a newer one
    e.respondWith(mine('./').then(hit => hit || fetch(req)));
    return;
  }
  e.respondWith(mine(req).then(hit => hit || fetch(req)));
});
