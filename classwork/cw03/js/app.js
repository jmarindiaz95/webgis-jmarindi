const mescalSegment = 0.25;
const chuckWagonSegment = 0.75;
const devilsBridgeSegment = 1.1;
const totalMiles = mescalSegment + chuckWagonSegment + devilsBridgeSegment;

// Sedona's July highs usually reach 90°F. 100°F is considered extreme heat.
const HEAT_THRESHOLD = 100;

document.querySelector("#total").textContent = `The hike to Devil's Bridge is ${totalMiles} miles one way over three trails.`;  
console.log('totalMiles:', totalMiles);

document.querySelector("#go").addEventListener("click", function() {
    const site = document.querySelector("#site").value;
    const hours = Number(document.querySelector("#hours").value);
    const temp = Number(document.querySelector("#temp").value);
    const hoursOnHeatDay = hours -1;
    const heat = temp >= HEAT_THRESHOLD;

    document.querySelector("#report").textContent = heat
    ? `${site}: ${temp}°F. EXTREME HEAT, open only ${hoursOnHeatDay} hours today.`
    : `${site}: ${temp}°F. Normal conditions, open ${hours} hours today.`;
});