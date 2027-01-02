// English (en): texts of the SUSE Labs simulator.
// Corrections are welcome: change the text on the right-hand side and send a pull request.
//   ui     interface texts. The key is the English text, the value its translation.
//          {n} stands for a number and must stay in the translation.
//   intro  welcome screen     about  About dialog
//   chat   sample answers of the assistant     tour   guided tour
// Keep the HTML tags (<b>, <a ...>) that appear in some texts.
SIM_LANG("en", {
 "intro": {
  "t": "A look ahead: the SUSE Labs console",
  "p": "This page is a <b>simulation</b>. It shows what the browser console for the SUSE labs will look like once the roadmap is implemented. All values are sample data: nothing is started and nothing costs money.",
  "h1": "What exists today",
  "l1": [
   "<b>Three lab repositories on AWS</b>: Rancher Rodeo, Harvester Rodeo and MLM Lab. Each has its own terminal menu: AWS SSO login, image builds, starting and removing a sandbox with a dead-man switch, addresses and credentials, and an infrastructure view with costs.",
   "<b>An all-in-one menu (AIO)</b> on top: one login for all three labs, the AWS costs of every lab at a glance, and a dependency check that offers to install missing tools.",
   "<b>The lab player for all three labs</b>: the whole track in the browser, without hosts entries. It builds on the player in rodeo-cli."
   ],
  "h2": "Still to come",
  "l2": [
   "The installer, this browser console, workshops with many seats (fleet), the custom-lab kit, the track builder, an assistant with a local model, more labs from the TMM catalogue, and GCP, Azure and local KVM besides AWS. In the console these parts are marked <i>planned</i> or <i>under construction</i>."
  ],
  "b": "Explore the simulation",
  "f": "You can open this note again under “About this simulation” in the menu.",
  "h3": "Already prepared for the real console",
  "l3": [
   "<b>Every button maps to an API call.</b> The interface between this console and its backend is drafted as an OpenAPI description with 107 calls: login, labs, images, sandboxes, jobs, costs and cleanup.",
   "<b>The architecture is decided.</b> A Python backend on the Linux computer of the console, reachable only there, with jobs that survive restarts and clean up after a cancel. The lab scripts get a machine mode, so terminal menus and console share the same logic.",
   "<b>A security concept is written.</b> Sign-in with a one-time link, no requests from other websites, secrets that can be written but never read back, a confirmation for everything destructive, and tags on every cloud resource."
  ]
 },
 "about": {
  "t": "About SUSE Labs",
  "ver": "Version",
  "verv": "preview",
  "vern": "The console is not released yet. From the first release on, its version number appears here.",
  "build": "Simulation of",
  "repos": "Lab repositories",
  "what_h": "What it is",
  "what": "A browser console for SUSE labs: build images, start sandboxes, follow jobs and play the lab tracks. An internal project of SUSE Solution Architects for demos, workshops and customer PoCs.",
  "based_h": "Built on",
  "based": "Lab tracks by <a href=\"https://github.com/SUSE-Technical-Marketing\" target=\"_blank\" rel=\"noopener\">SUSE Technical Marketing</a>. Lab player based on <a href=\"https://github.com/avaleror/rodeo-cli\" target=\"_blank\" rel=\"noopener\">rodeo-cli</a>.",
  "legal_h": "Legal",
  "legal_lf": "Harbor, K3s and Kubewarden are trademarks of The Linux Foundation.",
  "legal_src": "Sources and licences of all logos",
  "legal": [
   "Internal project: not a SUSE product, not supported by SUSE and provided without warranty.",
   "This page is a simulation. All values are sample data; nothing is started and nothing costs money.",
   "SUSE and the SUSE logo are registered trademarks of SUSE LLC in the United States and other countries. Other names and logos, such as Amazon Web Services, Google Cloud, Microsoft Azure, Ubuntu, CentOS, Ollama and Strata, belong to their respective owners.",
   "The Ubuntu, CentOS, Ollama, MCP and Podman logos come from Simple Icons (CC0), the Strata logo from the Strata repository (MIT). The flags in the language menu stand for languages, not for countries or states.",
   "The SUSE and SUSE Mono fonts are published by SUSE under the SIL Open Font License 1.1."
  ],
  "priv_h": "Privacy",
  "priv": "The page sets no cookies of its own. Your browser keeps the language, the colour mode and whether you have seen the introduction. Everything, the fonts included, comes with the page; nothing is loaded from other servers.",
  "intro": "About this simulation",
  "close": "Close",
  "fb_h": "Feedback",
  "fb": "Something missing, wrong or hard to understand? Open an issue in the app's public repository on GitHub, for corrections to a translation too.",
  "fbl": "Give feedback",
  "fbn": "Needs a GitHub account. Issues there are public, so leave out anything internal.",
  "prep_h": "Prepared for the real console",
  "real_h": "What is real here?",
  "real": [["This page", "Nothing but the links to other pages. Labs, costs, jobs, logins and new content are samples. Buttons only change what you see here."], ["The labs", "Rancher Rodeo, Harvester Rodeo and MLM Lab are real and run on AWS, started from their menus in the terminal."], ["The real console", "It exists. Its parts are tried on real AWS one after the other; some have only run with simulated labs so far. The current state is on the page “Status & roadmap”."], ["The app for the desktop", "Built and tried on Linux with Chrome and Firefox. Not tried on Windows or macOS yet, and not available for download."], ["Under construction", "The code is there, but not everything has been tried with real labs yet."], ["Planned", "An idea or a preview, no code behind it yet."]],
  "prep": "The API between console and backend, the architecture and the security concept are written down. The backend already implements this API; this page shows the same interface with sample data.",
  "prepn": "The documents are in the simulator repository: API draft, decisions, machine mode of the lab scripts and security concept. Access to the private repository is needed.",
  "prepl": "Open the documents"
 },
 "chat": {
  "ovn": "No. Your Harvester AMI contains SUSE Virtualization 1.8.2 with Kube-OVN 1.15.4. Guest clusters on the overlay network arrive with 1.9.0, and they are still experimental there. For this you need the bundle 1.9.1 and a new AMI. The interview checks the details and branches into the build.",
  "lic": "SUSE Observability is the only product in the Rancher lab that needs a licence key of its own. The first start asks for it once (menu 5) and keeps it in the git-ignored file `.aws-rodeo-secrets.env`. Without it the start stops before any instance is launched. You find the key in the SUSE Customer Center under Subscription, as the registration code “SUSE Observability”.",
  "ext": "I have prepared the extension, I do not extend anything myself. Check the card below and confirm; the dead-man switch then ends two hours later. The sandbox costs money for that time as well.",
  "start": "I don't start anything myself, but I have prepared the start. Check the costs below and confirm; the start then runs as a job.",
  "vm": "Two of three VMs are running: `web-01` on harvester1 and `db-01` on harvester2. `test-01` is stopped.",
  "cve": "One system: `client-sles15` has 7 updates waiting, 2 of them for security. `client-ubuntu` is up to date. I only read here; you schedule the patches in the MLM.",
  "pod": "The pod `shop-6d8f7c9b5-x2kq9` in the cluster production cannot load its image: `shop:1.4` does not exist in the registry. The last version that worked was `shop:1.3`.",
  "no": "I cannot look into **{name}** right now: {why}. I do not guess instead.",
  "liz": "Yes, as a planned add-on. Liz is the AI assistant of SUSE Rancher Prime and leads a crew of specialized agents. It needs Rancher 2.13 or newer; the lab has 2.15. On AWS the model would come from Bedrock, because the lab cannot reach the Ollama on your computer. With Ollama, Liz needs at least gpt-oss:20b and 24 GB of graphics memory. I am a separate assistant: I see all your labs, Liz sees the Rancher inside one lab.",
  "x": "In this simulation I only answer the sample questions. The real assistant looks up your labs, images and documents with its tools before it answers.",
  "st0": "No lab is running right now. This month the labs have cost {m} so far.",
  "st1": "Running now: {list}. Together that is {h} per hour; this month so far {m}.",
  "item": "{name} ({rate} per hour, dead-man switch in {left})",
  "itemp": "{name} ({rate} per hour, permanent)"
 },
 "tour": {
  "start": "Start the tour",
  "next": "Next",
  "back": "Back",
  "skip": "Skip the tour",
  "done": "Done",
  "n": "Step {a} of {b}",
  "soon": "planned",
  "s": [
   [
    "Everything at a glance",
    "What is running, what it costs per hour and what the month has cost so far. The labs themselves are right below."
   ],
   [
    "First steps in the real console",
    "After the installation the console opens this page by itself: pick labs, sign in, enter credentials, set a budget. The last step shows what is still missing before your first build."
   ],
   [
    "An app, not a web address",
    "Loading screen, a window of its own, a farewell: the SUSE Labs app brings the console to your desktop with an icon. It finds the way by itself, whether the console runs in a VM, in WSL, on your computer or in Kubernetes."
   ],
   [
    "Signed in to several clouds",
    "Every cloud has its own login, and several can be active at once. You confirm a code on any device, even your phone. Then you pick account and role from a list."
   ],
   [
    "Enter credentials once",
    "SCC, Application Collection, Docker Hub: stored once, used by all labs. What the terminal menus already know, you take over with one tap."
   ],
   [
    "Build images",
    "A lab starts from ready-made images. You build them once per region, then every start is much faster."
   ],
   [
    "Start a sandbox",
    "Choose how long the lab should run. After that the dead-man switch removes it, so no costs are left behind."
   ],
   [
    "Work in the lab player",
    "Chapters, terminal and product interface: the whole lab in one browser tab. Side by side on a computer; on a phone you switch between the views."
   ],
   [
    "Extend or switch off",
    "If a lab has to run longer, extend it here. The timer sits on the hosts themselves and works even if this console is off."
   ],
   [
    "Jobs keep running",
    "Builds and starts run on the server. Close the browser and the log is still there when you come back."
   ],
   [
    "Plan a workshop",
    "Pick a lab, up to 20 seats and a start: now or at a given time. The preflight shows whether your quota is enough, how long building takes and what it costs."
   ],
   [
    "Every seat builds itself",
    "Four at a time. If one fails, you build only that one again, the others are not touched. Seat 3 is such a case."
   ],
   [
    "One invitation for everyone",
    "The console writes the invitation with address and code, you send it. Everybody gets a lab of their own there, and you see who has which one. Afterwards you remove empty seats or the whole workshop at once."
   ],
   [
    "Stay up to date",
    "The console shows which versions you have and what is newer. If it would not start after an update, it goes back by itself."
   ],
   [
    "New content, by itself",
    "At every start the console looks for new chapters and new labs from Technical Marketing. You decide whether your labs use them. Four illustrated mini workshops show how that looks. They are samples."
   ],
   [
    "Keep costs under control",
    "Set a monthly budget and get warned in time. It counts for each cloud, and stored images are listed apart from sandboxes. Next to it you find leftovers of aborted starts and remove them."
   ],
   [
    "Cloud or your own computer",
    "Every lab says what it needs. The hardware check tells you whether it could also run on local KVM. The example here is the Edge Rodeo. It is still planned, so every cloud says “planned”."
   ],
   [
    "Put together your own lab",
    "You pick a bundle and adjust it. Size and estimated cost change right away."
   ],
   [
    "Write your own chapters",
    "The track builder is the place for everything the lab player shows: new scenarios, more chapters, your own version of a chapter. You try it out in the sandbox, then it goes into the player. What you build in the Rodeo Builder comes in here as well."
   ],
   [
    "Ask the assistant",
    "A chat about your labs with a local model, Ollama or Strata. It looks things up with its tools first, and you confirm every action yourself. Through MCP it also looks into the products in your labs, such as Rancher Prime, SUSE Virtualization or Multi-Linux Manager."
   ],
   [
    "Chat on every page",
    "This button opens the chat next to any page: as a side panel, a floating window or full screen. The conversation stays the same."
   ],
   [
    "Where things stand",
    "What already runs on real AWS, what has only been tested in simulation, and what comes next. This page grows with every test."
   ]
  ]
 }
});
