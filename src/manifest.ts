import { defineManifest } from "@crxjs/vite-plugin";

export default defineManifest({
  manifest_version: 3,
  name: "LandScope Estimator",
  short_name: "LandScope",
  version: "0.1.0",
  description: "Chrome extension scaffold for landscaping measurement and quoting workflows.",
  action: {
    default_popup: "popup.html",
    default_title: "LandScope"
  },
  options_page: "options.html",
  background: {
    service_worker: "src/background/index.ts",
    type: "module"
  },
  permissions: ["storage", "tabs"],
  host_permissions: [],
  web_accessible_resources: [
    {
      resources: ["estimator.html"],
      matches: ["<all_urls>"]
    }
  ]
});
