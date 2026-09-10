## webgis-jmarindi
### Author: Jesus Marin Diaz

Evaluation of a live web (Mapbiomas).
Diagram architecture of the chosen URL. 
Thin or thick inference and deployment model. 

Use of AI (Claude): Code to extract header of authorities and requests

import json
from collections import Counter, defaultdict

with open("/Users/jesusmarindiaz/Documents/WebGIS/DevSource/webgis-jmarindi/classwork/cw01/plataforma.mapbiomas.org.har", encoding="utf-8") as f:
    har = json.load(f)

entries = har["log"]["entries"]
print(f"Total requests: {len(entries)}")

by_host = defaultdict(lambda: {"count": 0, "bytes": 0, "mimetypes": Counter()})
for e in entries:
    url = e["request"]["url"]
    host = url.split("/")[2]
    size = e["response"]["content"].get("size", 0) or 0
    mime = e["response"]["content"].get("mimeType", "")
    by_host[host]["count"] += 1
    by_host[host]["bytes"] += size
    by_host[host]["mimetypes"][mime] += 1

for host, stats in sorted(by_host.items(), key=lambda x: -x[1]["bytes"]):
    print(f"{host}: {stats['count']} requests, {stats['bytes']} bytes, types={dict(stats['mimetypes'])}")

