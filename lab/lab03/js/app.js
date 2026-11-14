const libraryLoop = {
    name: "Library Loop",
    miles: 1.4,
    shadePct: 62,
    description: "Tempe Public Library to the Escalante Center"
};

const routes = [
    libraryLoop,
    { name: "Apache Line", miles: 1.1, shadePct: 38, description: "Apache Blvd stops to Clark Park." },
    { name: "Mill Avenue Walk", miles: 0.9, shadePct: 71, description: "Mill Ave awnings from Third Street to the Tempe Center." },
    { name: "McClintock Crossing", miles: 1.6, shadePct: 29, description: "McClintock Drive to the Escalante Center." },
    { name: "Rio Salado Path", miles: 2.1, shadePct: 48, description: "Rio Salado Parkway to the Marketplace station." }
];

for (const route of routes) {
    console.log(route.name);
}

function routeCard(route, mode){
    const article = document.createElement("article");
    article.className = "card";

    const h3 = document.createElement("h3");
    h3.textContent = route.name;

    const facts = document.createElement("p");
    facts.className = "facts";
    facts.textContent = route.miles + " miles, " + route.shadePct + "% shade" + " (" + shadeRating(route.shadePct) + ")";

    const desc = document.createElement("p");
    desc.className = "description";
    desc.textContent = route.description;

    const time = document.createElement("p");
    time.className = "time";
    const label = mode.charAt(0).toUpperCase() + mode.slice(1);
    time.textContent = label + ": " + minutesFor(route.miles, speedFor(mode)) + " minutes";

    article.append(h3, facts, desc, time);
    return article;
}

function drawRoutes(mode) {
    const holder = document.querySelector(".routes");
    holder.textContent = "";
    for (const route of routes) {
        holder.append(routeCard(route, mode));
    }
}
drawRoutes("walk");

function minutesFor(miles, mph) {
    return Math.round(miles / mph * 60);
}

function speedFor(mode) {
    switch (mode) {
        case "walk":
            return 3; // mph
        case "bike":
            return 10; // mph
        case "drive":
            return 25; // mph
        default:
            return 3; // default to walking speed
    }
}

for (const btn of document.querySelectorAll("[data-mode]")) {
    btn.addEventListener("click", function () {
        drawRoutes(btn.dataset.mode);
    });
}

function shadeRating(pct) {
    if (pct >= 60) {
        return "Good Shade";
    } else if (pct >= 40) {
        return "Patchy Shade";
    } else {
        return "Little Shade";
    }
}