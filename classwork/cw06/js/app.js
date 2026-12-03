async function getLayers() {
    const url = "https://investor-expenditures-norm-next.trycloudflare.com/geoserver/asu_webgis/wms?service=WMS&version=1.1.1&request=GetCapabilities";
    // Fetch the XML text
    const xml = await (await fetch(url)).text();
    // Parse it into an XML Document
    const doc = new DOMParser().parseFromString(xml, "text/xml");
    // Extract just the layer names
    const names = [...doc.querySelectorAll("Layer > Name")].map((n) => n.textContent);
    console.log("Available Layers:", names);
}
getLayers();

map = L.map('map').setView([33.4242, -111.9281], 13);
L.tileLayer.wms("https://investor-expenditures-norm-next.trycloudflare.com/geoserver/asu_webgis/wms", {
    layers: "asu_webgis:shade_finder",
    styles: "",
    format: "image/png", transparent: true,
    version: "1.1.1"
}).addTo(map);

const WMS = "https://investor-expenditures-norm-next.trycloudflare.com/geoserver/asu_webgis/wms";
let stack = "asu_webgis:shade_finder";

map.on("click", async (e) => {
    const b = map.getBounds(), s = map.getSize(), p = e.containerPoint;
    const url = WMS + "?service=WMS&version=1.1.1&request=GetFeatureInfo" +
        "&layers=" + stack + "&query_layers=" + stack + "&styles=" +
        "&srs=EPSG:4326&bbox=" + b.toBBoxString() +
        "&width=" + s.x + "&height=" + s.y +
        "&x=" + Math.round(p.x) + "&y=" + Math.round(p.y) +
        "&info_format=application/json&feature_count=5&buffer=10";
    const text = await (await fetch(url)).text();
    const data = JSON.parse(text);
    if (!data.features.length) return;
    const html = data.features.slice().reverse().map((f) => {
        const layer = f.id ? f.id.split(".")[0] : "DEM pixel";
        const rows = Object.entries(f.properties)
            .map(([k, v]) => "<tr><td><b>" + k + "</b></td><td>" + (v ?? "") + "</td></tr>").join("");
        return "<b>" + layer + "</b><table>" + rows + "</table>";
    }).join("<hr>");
    L.popup().setLatLng(e.latlng).setContent(html).openOn(map);
});

fetch(WMS + "?service=WMS&version=1.1.1&request=DescribeLayer&layers=" + stack)
    .then((r) => r.text())
    .then((xml) => {
        const doc = new DOMParser().parseFromString(xml, "text/xml");
        for (const d of doc.querySelectorAll("LayerDescription")) {
            const q = d.querySelector("Query");
            console.log(d.getAttribute("name"), "->", d.getAttribute("owsType"), q.getAttribute("typeName"), d.getAttribute("owsURL"));
        }
    });

const legend = L.control({ position: "bottomright" });
legend.onAdd = function () {
    const div = L.DomUtil.create("div");
    div.style.background = "white";
    div.style.padding = "6px";
    div.style.borderRadius = "4px";
    div.innerHTML = `<img src="${WMS}?service=WMS&version=1.1.1&request=GetLegendGraphic&format=image/png&layer=asu_webgis:shade_finder" alt="Legend">`;
    return div;
};
legend.addTo(map);

const WFS = "https://investor-expenditures-norm-next.trycloudflare.com/geoserver/asu_webgis/wfs";
fetch(WFS + "?service=WFS&version=2.0.0&request=GetCapabilities")
    .then((r) => r.text())
    .then((xml) => {
        console.log(xml);
        const doc = new DOMParser().parseFromString(xml, "text/xml");
        for (const t of doc.getElementsByTagNameNS("*", "FeatureType")) {
            console.log(t.getElementsByTagNameNS("*", "Name")[0].textContent,
                t.getElementsByTagNameNS("*", "DefaultCRS")[0].textContent);
        }
        const ops = [...doc.getElementsByTagNameNS("*", "Operation")].map((o) => o.getAttribute("name"));
        console.log("operations:", ops.join(", "));
    });

fetch(WFS + "?service=WFS&version=2.0.0&request=DescribeFeatureType&typeNames=asu_webgis:cooling_centers")
    .then((r) => r.text())
    .then((xml) => {
        console.log(xml);
        const doc = new DOMParser().parseFromString(xml, "text/xml");
        for (const el of doc.getElementsByTagNameNS("*", "element")) {
            const type = el.getAttribute("type");
            if (!type || type.endsWith("Type")) continue;
            console.log(el.getAttribute("name"), type, el.getAttribute("nillable") === "false" ? "required" : "optional");
        }
    });

async function getFeatures() {
    const cql = "kind = 'Cooling Center'";
    const url = WFS + "?service=WFS&version=2.0.0&request=GetFeature" +
        "&typeNames=asu_webgis:cooling_centers" +
        "&outputFormat=application/json&srsName=EPSG:4326" +
        "&cql_filter=" + encodeURIComponent(cql);
    const data = await (await fetch(url)).json();
    console.log(data.numberMatched, "rows", data.features[0]);
    const results = L.geoJSON(data, {
        pointToLayer: (f, latlng) => L.circleMarker(latlng, {
            radius: 7, color: "#8c1d40", weight: 1.5, fillColor: "#ffc000", fillOpacity: 0.9
        }),
        onEachFeature: (f, layer) => layer.bindPopup(f.properties.name + "<br>" + f.properties.city)
    }).addTo(map);
}
getFeatures();

async function transaction(xml, user, pass) {
    const headers = { "Content-Type": "text/xml" };
    if (user) headers["Authorization"] = "Basic " + btoa(user + ":" + pass);
    const r = await fetch(WFS, { method: "POST", headers, body: xml });
    console.log(await r.text());
}

const head = `<wfs:Transaction service="WFS" version="1.1.0"
    xmlns:wfs="http://www.opengis.net/wfs" xmlns:gml="http://www.opengis.net/gml"
    xmlns:ogc="http://www.opengis.net/ogc" xmlns:asu_webgis="http://sgsup.asu.edu/webgis">`;
const tail = `</wfs:Transaction>`;

const insert = head + `
    <wfs:Insert>
        <asu_webgis:cooling_centers>
            <asu_webgis:name>Class demo site</asu_webgis:name>
            <asu_webgis:kind>Class demo</asu_webgis:kind>
            <asu_webgis:geom><gml:Point srsName="EPSG:4326"><gml:pos>-111.94 33.4255</gml:pos></gml:Point></asu_webgis:geom>
        </asu_webgis:cooling_centers>
    </wfs:Insert>` + tail;

transaction(insert, "admin", prompt("GeoServer password"));

document.getElementById("dl").addEventListener("click", async () => {
    const url = WFS + "?service=WFS&version=2.0.0&request=GetFeature" +
        "&typeNames=asu_webgis:cooling_centers&outputFormat=application/json&srsName=EPSG:4326" +
        "&cql_filter=" + encodeURIComponent("kind = 'Cooling Center'");
    const blob = await (await fetch(url)).blob();
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "cooling_centers.geojson";
    a.click();
});

const WCS = "https://investor-expenditures-norm-next.trycloudflare.com/geoserver/asu_webgis/wcs";
const COV = "asu_webgis__phoenix_metro_dem_3dep_30m";
// WCS 2.0 writes the colon as a double underscore
fetch(WCS + "?service=WCS&version=2.0.1&request=GetCapabilities")
    .then((r) => r.text())
    .then((xml) => {
        const doc = new DOMParser().parseFromString(xml, "text/xml");
        const ids = [...doc.getElementsByTagNameNS("*", "CoverageId")].map((e) => e.textContent);
        const formats = [...doc.getElementsByTagNameNS("*", "formatSupported")].map((e) => e.textContent);
        console.log("coverages:", ids);
        console.log("formats:", formats);
    });

fetch(WCS + "?service=WCS&version=2.0.1&request=DescribeCoverage&coverageId=" + COV)
    .then((r) => r.text())
    .then((xml) => {
        const doc = new DOMParser().parseFromString(xml, "text/xml");
        const env = doc.getElementsByTagNameNS("*", "Envelope")[0];
        console.log("crs:", env.getAttribute("srsName"), "axes:", env.getAttribute("axisLabels"));
        console.log("lower:", doc.getElementsByTagNameNS("*", "lowerCorner")[0].textContent);
        console.log("upper:", doc.getElementsByTagNameNS("*", "upperCorner")[0].textContent);
        console.log("grid high:", doc.getElementsByTagNameNS("*", "high")[0].textContent);
        console.log("band:", doc.getElementsByTagNameNS("*", "field")[0].getAttribute("name"),
            "no-data:", doc.getElementsByTagNameNS("*", "nilValue")[0].textContent);
    });

document.getElementById("dem").addEventListener("click", () => {
    const b = map.getBounds();
    const sw = L.CRS.EPSG3857.project(b.getSouthWest());
    const ne = L.CRS.EPSG3857.project(b.getNorthEast());
    const url = WCS + "?service=WCS&version=2.0.1&request=GetCoverage&coverageId=" + COV +
        "&subset=X(" + sw.x.toFixed(0) + "," + ne.x.toFixed(0) + ")" +
        "&subset=Y(" + sw.y.toFixed(0) + "," + ne.y.toFixed(0) + ")" +
        "&scaleFactor=0.25&format=image/tiff";
    console.log(url);
    window.location.href = url;
});