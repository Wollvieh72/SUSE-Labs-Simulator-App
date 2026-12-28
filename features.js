/* Status of the Hub's features, shown as tags in the simulator ("planned", "under construction", "new").
   Changed with tools/release.py, not by hand; the process is in docs/releasing.md.
   status: planned | construction | new | done   since: the Hub version in which the feature was finished */
SIM_HUB({
 "version": "0.2.0",
 "date": "2026-12-28",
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
