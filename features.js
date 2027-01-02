/* Status of the Hub's features, shown as tags in the simulator ("planned", "under construction", "new").
   Changed with tools/release.py, not by hand; the process is in docs/releasing.md.
   status: planned | construction | new | done   since: the Hub version in which the feature was finished */
SIM_HUB({
 "version": "0.2.23",
 "date": "2027-01-02",
 "features": {
  "edge": {"name": "Edge Rodeo", "status": "planned"},
  "telco": {"name": "Telco Cloud Rodeo", "status": "planned"},
  "aif": {"name": "AI Factory Rodeo", "status": "planned"},
  "composer": {"name": "Custom labs", "status": "planned"},
  "scen": {"name": "Scenarios", "status": "planned"},
  "life": {"name": "Lifecycle and interview", "status": "construction"},
  "fleet": {"name": "Fleet", "status": "construction"},
  "logins": {"name": "Logins and credentials", "status": "construction"},
  "assistant": {"name": "Assistant", "status": "construction"},
  "budget": {"name": "Budget alarm", "status": "construction"},
  "cleanup": {"name": "Clean up the AWS account", "status": "construction"},
  "container": {"name": "Container mode", "status": "construction"},
  "content": {"name": "New player content", "status": "construction"},
  "builder": {"name": "Track builder", "status": "construction"},
  "setup": {"name": "First setup", "status": "construction"},
  "desktop": {"name": "Desktop app", "status": "construction"}
 }
});
/* What the page "Status & roadmap" shows; changed by hand after a test, together with the date. This file is public:
   no names of colleagues, no customers, nothing internal. New texts go into all languages in i18n/.
   [level, what, date of the test on real AWS, note]   level: real (works on real AWS) | sim (tested in simulation only) | planned */
SIM_ROAD({
 "updated": "2027-01-02",
 "groups": [
  ["Labs on AWS", [
   ["real", "Three labs: Rancher Rodeo, Harvester Rodeo, MLM Lab", "", "Started from their menus in the terminal."],
   ["real", "Lab player in all three labs", "", "The whole track in one browser tab."]
  ]],
  ["Machine mode: how the console controls the labs", [
   ["real", "Read state, images, quota and leftovers of all three labs", "2026-12-30", ""],
   ["real", "MLM Lab: start, health check, extend, cancel, remove", "2026-12-30", "Nothing was left behind. Cancelled only shortly after the start so far."],
   ["real", "MLM Lab: dead-man switch off and on, link to the lab player", "2026-12-31", ""],
   ["sim", "Harvester Rodeo and Rancher Rodeo: from start to removal", "", ""],
   ["sim", "Build images", "", ""]
  ]],
  ["Browser console", [
   ["real", "First setup with AWS login and credentials", "2027-01-02", "Google Cloud, Microsoft Azure and local KVM are only simulated so far."],
   ["real", "Show state and images of all three labs", "2027-01-02", ""],
   ["sim", "Start and remove labs, build images, jobs and logs", "", "Next step: start the MLM Lab from the console."],
   ["sim", "Costs, budget alarm and cleanup", "", ""],
   ["sim", "Assistant with a local model", "", ""],
   ["sim", "New player content, versions and lifecycle", "", ""],
   ["sim", "Track builder: take over what you built in the Rodeo Builder", "", ""]
  ]],
  ["Workshops with many seats (Fleet)", [
   ["sim", "Seats: build, build again, extend, remove", "", ""],
   ["sim", "Page on which participants get a lab with one code", "", "The page itself comes from rodeo-cli and works. Its machine has not run on AWS yet."],
   ["sim", "Start at a given time and a finished invitation", "", ""],
   ["sim", "Names of your own and a certificate browsers trust", "", ""]
  ]],
  ["Installation", [
   ["sim", "Installer for Linux, macOS and WSL", "", "Tried on Linux only so far."],
   ["sim", "App for the desktop", "", "Tried on Linux only so far."],
   ["sim", "Console as a container, also in Kubernetes", "", ""]
  ]],
  ["More labs and places", [
   ["planned", "Edge Rodeo, Telco Cloud Rodeo, AI Factory Rodeo", "", ""],
   ["planned", "Custom labs and scenarios", "", ""],
   ["planned", "Google Cloud, Microsoft Azure and local KVM", "", ""]
  ]]
 ],
 "next": [
  "Start labs from the console with real AWS: MLM Lab first, then Harvester and Rancher, then the images.",
  "Bring the three labs into one shape and one place.",
  "Describe labs as data, so that a new lab needs no new code.",
  "Try workshops with real labs.",
  "New labs, then further clouds."
 ]
});
