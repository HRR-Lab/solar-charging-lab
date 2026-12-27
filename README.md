# Solar charging lab

**[Open the interactive demo](https://hrr-lab.github.io/solar.html)** · [Engineering portfolio](https://hrr-lab.github.io/)

How many evening visits should move into daylight? Explore a simplified solar garage serving 240 electric three-wheelers a day.

## Try it

At 40 shifts, 480 kWh comes from solar and 480 kWh from the grid. At 70 shifts, grid use falls to 360 kWh. More shifts cannot reduce grid use further under these assumptions.

## Model and limits

Assume 80 daytime and 160 evening visits, 4 kWh per visit and 600 kWh of solar generation per day. Daytime charging uses solar first. There is no storage, export credit or hourly power constraint. These illustrative inputs are independent of the team’s annual Dhaka simulation.

## Run locally

Open `index.html` in a browser. All calculations run locally with no dependencies. To check the model and rendering logic, run `node test.cjs` from the repository root with Node.js 18 or newer.

This educational companion was built with AI assistance for Hasan Rayhan Rabbe’s portfolio.

## Inspect the data

Use **Download CSV** to export the selected charging scenario and its daily energy balance. The browser generates the file locally.
