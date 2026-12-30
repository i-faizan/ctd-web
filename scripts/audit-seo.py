"""Audit static output after npm run build. Standard library only."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, parse_qs
import json, xml.etree.ElementTree as ET

root = Path(__file__).resolve().parent.parent
out = root / ".next" / "server" / "app"
manifest = json.loads((root / ".next" / "prerender-manifest.json").read_text())
routes = [r for r in manifest["routes"] if not r.startswith("/_") and (out / ("index.html" if r == "/" else r.lstrip("/")+".html")).exists()]
errors = []
expected_origin = "https://coupletodo.com"
def check_origin(url, context):
    parsed = urlsplit(url)
    if f"{parsed.scheme}://{parsed.netloc}" != expected_origin:
        errors.append(f"{context}: incorrect canonical origin {url}")
titles = set()
languages = {"en":"en","fr":"fr","es":"es","de":"de","zh":"zh-Hans","ar":"ar","ja":"ja"}
localized_prefixes=set(languages)-{"en"}
html_alternates = {}
def route_path(url): return urlsplit(url).path.rstrip("/") or "/"
def route_locale(route):
    first=route.split("/")[1]
    return (first, "/"+"/".join(route.split("/")[2:])) if first in localized_prefixes else ("en",route)
def localized_route(locale,base): return base if locale=="en" else "/"+locale+("" if base=="/" else base)
class Page(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.h1=0;self.title="";self.in_title=False;self.canonical="";self.description="";self.og="";self.hrefs=[];self.json=[];self.in_json=False;self.script=""; self.lang=""; self.dir="ltr"; self.alternates={}
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if tag=="html":self.lang=a.get("lang","");self.dir=a.get("dir","ltr")
        if tag=="link" and a.get("rel")=="alternate" and a.get("hreflang"):self.alternates[a["hreflang"]]=a.get("href","")
        if tag=="h1":self.h1+=1
        if tag=="title":self.in_title=True
        if tag=="link" and a.get("rel")=="canonical":self.canonical=a.get("href","")
        if tag=="meta" and a.get("name")=="description":self.description=a.get("content","")
        if tag=="meta" and a.get("property")=="og:image" and not self.og:self.og=a.get("content","")
        if tag=="a" and "href" in a:self.hrefs.append(a["href"])
        if tag=="script" and a.get("type")=="application/ld+json":self.in_json=True;self.script=""
    def handle_data(self,data):
        if self.in_title:self.title+=data
        if self.in_json:self.script+=data
    def handle_endtag(self,tag):
        if tag=="title":self.in_title=False
        if tag=="script" and self.in_json:self.in_json=False;self.json.append(self.script)
route_set=set(routes)
store_count=0
for route in routes:
    file=out/("index.html" if route=="/" else route.lstrip("/")+".html")
    p=Page();p.feed(file.read_text())
    locale,base=route_locale(route)
    if p.lang!=languages[locale] or p.dir!=("rtl" if locale=="ar" else "ltr"):errors.append(f"{route}: incorrect html language/direction {p.lang}/{p.dir}")
    expected={v:localized_route(k,base) for k,v in languages.items() if localized_route(k,base) in route_set}
    if len(expected)>1:expected["x-default"]=base
    else:expected={}
    actual={k:route_path(v) for k,v in p.alternates.items()}
    html_alternates[route]=actual
    for url in p.alternates.values():check_origin(url, f"{route} hreflang")
    if actual!=expected:errors.append(f"{route}: incorrect or nonreciprocal hreflang {actual}")
    if p.h1!=1:errors.append(f"{route}: {p.h1} H1s")
    if not p.title or p.title in titles:errors.append(f"{route}: missing or duplicate title {p.title}")
    titles.add(p.title)
    check_origin(p.canonical, route)
    if urlsplit(p.canonical).path.rstrip("/")!=route.rstrip("/"):errors.append(f"{route}: incorrect canonical {p.canonical}")
    if not p.description:errors.append(f"{route}: missing description")
    check_origin(p.og, f"{route} Open Graph image")
    if not p.og or not (root/"public"/urlsplit(p.og).path.lstrip("/")).is_file():errors.append(f"{route}: missing social image {p.og}")
    for script in p.json:
        try:json.loads(script)
        except ValueError:errors.append(f"{route}: invalid JSON-LD")
    if not p.json:errors.append(f"{route}: missing structured data")
    for href in p.hrefs:
        u=urlsplit(href)
        if href.startswith("/") and not href.startswith("//") and u.path.rstrip("/") not in {s.rstrip("/") for s in route_set} and not (root/"public"/u.path.lstrip("/")).is_file():
            errors.append(f"{route}: unresolved internal route {href}")
        if u.netloc in ("play.google.com","apps.apple.com"):
            store_count+=1;q=parse_qs(u.query)
            if u.netloc=="play.google.com" and q.get("id")!=["com.fyizan.hourstory"]:errors.append(f"{route}: wrong Play ID: {href}")
            if u.netloc=="apps.apple.com" and not u.path.endswith("/id6787663620"):errors.append(f"{route}: wrong Apple ID: {href}")
            if q.get("utm_source")!=["website"] or q.get("utm_medium")!=["organic"] or not q.get("utm_campaign"):errors.append(f"{route}: missing/duplicate tracking: {href}")
sitemap=ET.fromstring((out/"sitemap.xml.body").read_bytes())
xmlpaths={urlsplit(v.text).path.rstrip("/") or "/" for v in sitemap.iter("{http://www.sitemaps.org/schemas/sitemap/0.9}loc")}
if xmlpaths!=route_set:errors.append(f"sitemap mismatch: {sorted(xmlpaths^route_set)}")
for item in sitemap.findall("{http://www.sitemaps.org/schemas/sitemap/0.9}url"):
    loc=item.find("{http://www.sitemaps.org/schemas/sitemap/0.9}loc")
    route=route_path(loc.text)
    check_origin(loc.text, f"{route} sitemap")
    for e in item.findall("{http://www.w3.org/1999/xhtml}link"):
        if e.attrib.get("rel")=="alternate":check_origin(e.attrib["href"], f"{route} sitemap hreflang")
    alternatives={e.attrib["hreflang"]:route_path(e.attrib["href"]) for e in item.findall("{http://www.w3.org/1999/xhtml}link") if e.attrib.get("rel")=="alternate"}
    if alternatives!=html_alternates.get(route,{}):errors.append(f"{route}: sitemap hreflang differs from page")

robots=(out/"robots.txt.body").read_text()
if f"Sitemap: {expected_origin}/sitemap.xml" not in robots:errors.append("robots.txt sitemap origin mismatch")
rss=ET.fromstring((out/"blog/rss.xml.body").read_bytes())
for link in rss.findall(".//link")+rss.findall(".//guid"):
    if link.text:check_origin(link.text,"RSS")
print(f"Audited {len(routes)} pages; {len(titles)} unique titles; {len(xmlpaths)} sitemap URLs; {store_count} store links.")
for error in errors: print("FAIL:",error)
if errors: raise SystemExit(1)
print("PASS: canonical origin, sitemap and RSS domain, one H1, canonical, title, description, social image, valid JSON-LD, local routes, language/direction, reciprocal hreflang, and tracked store links on all audited pages.")
