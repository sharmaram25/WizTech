import { prime } from './cache';

// The build leaves the first screen's data in the page. It is shown at once, then checked
// against the database like anything else that is out of date. See vite.config.js.
const element = document.getElementById('first-data');

if (element) for (const [key, data] of Object.entries(JSON.parse(element.textContent))) prime(key, data);
