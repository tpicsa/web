resolveImg(b) {
            if (b.has("cdn")) {
                const p = (b.get("cdn") || "").trim();
                if (p) return d.cdnBase + (p.startsWith("/") ? p : "/" + p);
            }
            return (b.get("src") || "").trim();
        },
        siteHeader(b, defaultSite = "Tpicsa Academy", defaultIcon = "https://jsdelivr.net/svgs/chrome.svg") {
            const site = d.escapeHtml(b.get("site") || defaultSite);
            const href = d.escapeHtml(b.get("href") || "#");
            const crumb = d.escapeHtml(b.get("breadcrumb") || b.get("cite") || href);
            const icon = d.escapeHtml(b.get("icon") || defaultIcon);
            return `<div style="display:flex;align-items:center;gap:12px;margin-bottom:6px"><span style="display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:50%;background:#f1f3f4;border:1px solid #e8eaed;overflow:hidden;flex-shrink:0"><img src="${icon}" alt="${site}" referrerpolicy="no-referrer" style="width:16px;height:16px;object-fit:contain" /></span><div style="min-width:0;line-height:1.3"><div style="font-size:14px;font-weight:400;color:#202124;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${site}</div><div style="font-size:12px;color:#4d5156;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${crumb}</div></div></div>`;
        },
        as: Object.freeze({
            // 1. Classic Google Search Web Result (`as="text"`)
            text: (b) => {
                const href = d.escapeHtml(b.get("href") || "#");
                const title = d.escapeHtml(b.get("title") || "");
                const desc = d.escapeHtml(b.get("desc") || "");
                const date = b.get("date") ? `<span style="color:#5f6368">${d.escapeHtml(b.get("date"))} — </span>` : "";
                const meta = b.get("meta") ? `<div style="margin-top:6px;font-size:12.5px;color:#5f6368">${d.escapeHtml(b.get("meta"))}</div>` : "";
                const thumb = d.resolveImg(b);

                b.ui = "d:block; wd:100%; max-wd:652px; mb:28px | a[data-res-lnk]:hover@td:underline";
                b.inner = `${d.siteHeader(b)}<div style="display:flex;align-items:flex-start;justify-content:space-between;gap:16px"><div style="flex:1;min-width:0"><a data-res-lnk href="${href}" style="display:inline-block;font-size:20px;font-weight:400;line-height:1.3;color:#1a0dab;text-decoration:none;margin-bottom:4px">${title}</a><div style="font-size:14px;line-height:1.58;color:#4d5156;word-break:break-word">${date}${desc}</div>${meta}</div>${thumb ? `<a href="${href}" style="flex-shrink:0;width:92px;height:92px;border-radius:8px;overflow:hidden;border:1px solid #dadce0;background:#f8f9fa"><img src="${d.escapeHtml(thumb)}" alt="${title}" loading="lazy" referrerpolicy="no-referrer" style="width:100%;height:100%;object-fit:cover;display:block" /></a>` : ""}</div>`;
            },

            // 2. Google Video SERP Result (`as="video"`)
            video: (b) => {
                const vid = (b.get("vid") || "").trim();
                const href = d.escapeHtml(b.get("href") || (vid ? `${d.ytWatch}${encodeURIComponent(vid)}` : "#"));
                const title = d.escapeHtml(b.get("title") || "");
                const desc = d.escapeHtml(b.get("desc") || "");
                const channel = d.escapeHtml(b.get("channel") || b.get("site") || "YouTube · Tpicsa");
                const date = d.escapeHtml(b.get("date") || "");
                const duration = d.escapeHtml(b.get("duration") || "");
                const views = d.escapeHtml(b.get("views") || "");
                const thumb = vid ? `${d.ytThumb}${encodeURIComponent(vid)}/hqdefault.jpg` : d.resolveImg(b);
                const subLine = [channel, views, date].filter(Boolean).join(" · ");

                b.ui = "d:block; wd:100%; max-wd:652px; mb:26px | a[data-res-lnk]:hover@td:underline";
                b.inner = `${d.siteHeader(b, "YouTube · Tpicsa", d.ytIcon)}<a data-res-lnk href="${href}" style="display:inline-block;font-size:20px;font-weight:400;line-height:1.3;color:#1a0dab;text-decoration:none;margin-bottom:8px">${title}</a><div style="display:flex;align-items:flex-start;gap:14px"><a href="${href}" style="position:relative;flex-shrink:0;width:168px;height:94px;border-radius:8px;overflow:hidden;background:#000000;border:1px solid #dadce0">${thumb ? `<img src="${d.escapeHtml(thumb)}" alt="${title}" loading="lazy" referrerpolicy="no-referrer" style="width:100%;height:100%;object-fit:cover;display:block" />` : ""}<span style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.22)"><span style="display:inline-flex;align-items:center;justify-content:center;width:34px;height:34px;border-radius:50%;background:rgba(32,33,36,0.8)">${d.playSvg}</span></span>${duration ? `<span style="position:absolute;bottom:6px;right:6px;padding:1px 6px;border-radius:4px;background:rgba(0,0,0,0.82);color:#ffffff;font-size:11.5px;font-weight:500;line-height:1.4">${duration}</span>` : ""}</a><div style="flex:1;min-width:0">${desc ? `<div style="font-size:14px;line-height:1.54;color:#4d5156;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;margin-bottom:6px">${desc}</div>` : ""}${subLine ? `<div style="font-size:12.5px;color:#5f6368">${subLine}</div>` : ""}</div></div>`;
            },
            // 3. Google News Card (`as="news"`)
            news: (b) => {
                const href = d.escapeHtml(b.get("href") || "#");
                const title = d.escapeHtml(b.get("title") || "");
                const desc = d.escapeHtml(b.get("desc") || "");
                const source = d.escapeHtml(b.get("site") || "Tpicsa News");
                const date = d.escapeHtml(b.get("date") || "");
                const badge = b.get("badge") ? `<span style="display:inline-block;padding:1px 7px;border-radius:4px;background:#fce8e6;color:#c5221f;font-size:11px;font-weight:500;margin-right:6px">${d.escapeHtml(b.get("badge"))}</span>` : "";
                const thumb = d.resolveImg(b);

                b.ui = "d:block; wd:100%; max-wd:652px; pd:16px; mb:16px; bg-color:#ffffff; bd:1px solid #dadce0; bdr:8px; txn:box-shadow 0.15s ease, border-color 0.15s ease | :hover@box-shadow:0 1px 6px rgba(32,33,36,0.16); bd-color:#d2e3fc | a[data-res-lnk]:hover@td:underline";
                b.inner = `<div style="display:flex;align-items:flex-start;justify-content:space-between;gap:16px"><div style="flex:1;min-width:0"><div style="display:flex;align-items:center;gap:6px;margin-bottom:6px;font-size:12.5px;font-weight:500;color:#5f6368">${badge}<span>${source}</span></div><a data-res-lnk href="${href}" style="display:block;font-size:17px;font-weight:500;line-height:1.38;color:#1a0dab;text-decoration:none;margin-bottom:6px">${title}</a>${desc ? `<div style="font-size:14px;line-height:1.52;color:#4d5156;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;margin-bottom:8px">${desc}</div>` : ""}${date ? `<div style="font-size:12px;color:#5f6368">${date}</div>` : ""}</div>${thumb ? `<a href="${href}" style="flex-shrink:0;width:100px;height:100px;border-radius:8px;overflow:hidden;border:1px solid #e8eaed;background:#f8f9fa"><img src="${d.escapeHtml(thumb)}" alt="${title}" loading="lazy" referrerpolicy="no-referrer" style="width:100%;height:100%;object-fit:cover;display:block" /></a>` : ""}</div>`;
            },

            // 4. Google Discover / Study Article Card (`as="article"`)
            article: (b) => {
                const href = d.escapeHtml(b.get("href") || "#");
                const title = d.escapeHtml(b.get("title") || "");
                const desc = d.escapeHtml(b.get("desc") || "");
                const tag = d.escapeHtml(b.get("tag") || b.get("site") || "Study Material");
                const meta = d.escapeHtml([b.get("author"), b.get("date"), b.get("read-time")].filter(Boolean).join(" · "));
                const thumb = d.resolveImg(b);

                b.ui = "d:block; wd:100%; max-wd:652px; mb:20px; bg-color:#ffffff; bd:1px solid #dadce0; bdr:12px; overflow:hidden; txn:box-shadow 0.15s ease, border-color 0.15s ease | :hover@box-shadow:0 2px 8px rgba(32,33,36,0.16); bd-color:#d2e3fc | a[data-res-lnk]:hover@color:#1a73e8";
                b.inner = `${thumb ? `<a href="${href}" style="display:block;width:100%;aspect-ratio:16/9;overflow:hidden;background:#f8f9fa;border-bottom:1px solid #e8eaed"><img src="${d.escapeHtml(thumb)}" alt="${title}" loading="lazy" referrerpolicy="no-referrer" style="width:100%;height:100%;object-fit:cover;display:block" /></a>` : ""}<div style="padding:16px 20px 18px 20px"><div style="font-size:12px;font-weight:500;color:#1a73e8;letter-spacing:0.01em;margin-bottom:4px">${tag}</div><a data-res-lnk href="${href}" style="display:block;font-size:18.5px;font-weight:500;line-height:1.38;color:#202124;text-decoration:none;margin-bottom:6px">${title}</a>${desc ? `<div style="font-size:14px;line-height:1.6;color:#4d5156;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;margin-bottom:10px">${desc}</div>` : ""}${meta ? `<div style="font-size:12.5px;color:#5f6368">${meta}</div>` : ""}</div>`;
            }
        })
    }));

    const render = () => {
        let mode = (b.get("as") || "auto").toLowerCase();
        if (mode === "auto") {
            mode = b.has("vid") ? "video" : b.has("badge") ? "news" : (b.has("tag") || b.has("author")) ? "article" : "text";
        }
        (d.as[mode] ?? d.as.text)(b);
    };

    render();

    b.define("pushUpdate", (props) => {
        if (props && typeof props === "object") {
            Object.entries(props).forEach(([k, v]) => {
                if (v === null || v === undefined) b.remove(k);
                else b.set(k, String(v));
            });
            render();
        }
    });
});
xml.reg("xml-fetch", "div", (b = xml.ref) => {
    const d = (window.XML_FETCH ||= Object.freeze({
        cdnImages: "https://cdn.jsdelivr.net/gh/tpicsa/web@images",
        cdnPartials: "https://cdn.jsdelivr.net/gh/tpicsa/web@partials",
        fallbackIcon: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="9" opacity="0.2"/><path d="M12 7v6m0 4h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
        fallbackImage: "https://cdn.jsdelivr.net/gh/tpicsa/web@images/resx/fallback.png",
        svgCache: new Map(),
        htmlCache: new Map(),
        resolveCdn(raw, base) {
            const p = (raw || "").trim();
            if (!p) return "";
            return /^(https?:|data:|blob:)/i.test(p) ? p : base + (p.startsWith("/") ? p : "/" + p);
        },
        fetchText(cache, url) {
            if (cache.has(url)) return cache.get(url);
            const req = fetch(url)
                .then((r) => (r.ok ? r.text() : ""))
                .catch(() => "");
            cache.set(url, req);
            return req;
        },
        injectHtml(target, rawHtml) {
            const range = document.createRange();
            range.selectNodeContents(target);
            target.replaceChildren(range.createContextualFragment(rawHtml));
        },
        bindSrc(b, onRefresh) {
            b.bind("src", () => b.get("src"), (t) => {
                const prev = b.get("src");
                if (t != null) b.set("src", t);
                if (t && prev === t && b.has("refresh") && onRefresh) onRefresh();
            });
            b.define("pushUpdate", (t) => { if (t != null) b.root.src = t.toString(); });
        },
        as: Object.freeze({
            // 1. Inline SVG Icon from `@images` (`as="icon"` + `icon-style="..."`)
            icon: (b) => {
                b.ui = "d:inline-flex; ai:center; jc:center; wd:20px; ht:20px; flex-shrink:0";

                const applyIcon = (svgMarkup) => {
                    b.inner = svgMarkup || d.fallbackIcon;
                    const svgEl = b.root.querySelector("svg");
                    if (svgEl) {
                        const svgWrap = new xml(svgEl);
                        svgWrap.ui = `d:block; wd:100%; ht:100%; ${b.get("icon-style") || ""}`;
                        b.svg = svgWrap;
                    }
                };

                const loadIcon = () => {
                    const url = d.resolveCdn(b.get("src"), d.cdnImages);
                    if (!url) {
                        applyIcon(d.fallbackIcon);
                        return;
                    }
                    b.toggle("loading", true);
                    d.fetchText(d.svgCache, url)
                        .then((txt) => applyIcon(txt && txt.includes("<svg") ? txt : d.fallbackIcon))
                        .finally(() => b.toggle("loading", false));
                };

                d.bindSrc(b, loadIcon);
                b.observe("src", loadIcon);
                loadIcon();
            },

            // 2. Responsive Background Image from `@images` (`as="image"`)
            image: (b) => {
                b.ui = "d:inline-block; bg-size:cover; bg-position:center; bg-repeat:no-repeat";

                const loadImg = () => {
                    const url = d.resolveCdn(b.get("src"), d.cdnImages);
                    if (!url) {
                        b.root.style.backgroundImage = `url("${d.fallbackImage}")`;
                        return;
                    }
                    b.root.style.backgroundImage = `url("${url}")`;
                    const probe = new Image();
                    probe.onerror = () => {
                        b.root.style.backgroundImage = `url("${d.fallbackImage}")`;
                    };
                    probe.src = url;
                };

                d.bindSrc(b, loadImg);
                b.observe("src", loadImg);
                loadImg();
            },

            // 3. Static HTML UI Fragment from `@partials` (`as="html"`, zero load on .NET server)
            html: (b) => {
                b.ui = "d:block; wd:100%";
                let loadedUrl = "";

                const loadHtml = () => {
                    const cdnUrl = d.resolveCdn(b.get("src"), d.cdnPartials);
                    if (!cdnUrl || (!b.has("refresh") && cdnUrl === loadedUrl)) return;
                    b.toggle("loading", true);
                    d.fetchText(d.htmlCache, cdnUrl)
                        .then((htmlTxt) => {
                            if (htmlTxt) {
                                d.injectHtml(b.root, htmlTxt);
                                loadedUrl = cdnUrl;
                            }
                        })
                        .finally(() => b.toggle("loading", false));
                };

                d.bindSrc(b, loadHtml);
                b.define("load", loadHtml);
                b.observe("src", loadHtml);
                if (b.has("src") && !b.has("lazy")) loadHtml();
            },

            // 4. Dynamic .NET Server Razor Partial (`as="partial"`, `server="cloud|azure"`)
            partial: (b) => {
                b.ui = "d:block; pos:relative; min-ht:60px; bg-color:#ffffff; overflow-y:auto; bdr:8px; wd:fit-content; max-wd:100%; ht:fit-content; sb-width:thin; sb-color:#dadce0 transparent";
                let op = "";

                b.bind("server", () => b.get("server") || "cloud", (t) => b.set("server", t ?? "cloud"));
                d.bindSrc(b, () => b.root.load(true));

                b.define("typeModal", () => {
                    const e = b.root.parentElement;
                    if (!e || !e.hasAttribute("is")) return undefined;
                    const asAttr = e.getAttribute("as");
                    return asAttr === "modal" ? "xml" : asAttr === "sticky" ? "sticky" : undefined;
                });

                b.define("show", (state = true) => {
                    const parent = b.root.typeModal();
                    if (parent !== undefined && typeof b.root.parentElement.show === "function") {
                        b.root.parentElement.show(state);
                    }
                    if (parent === "xml") {
                        b.ui = "bdr:12px; max-wd:90vw; max-ht:80vh !important; bd:1px solid #dadce0; box-shadow:0 8px 28px rgba(32,33,36,0.2); overflow-y:auto; sb-width:thin; sb-color:#dadce0 transparent; bg-color:#ffffff";
                        b.md = "mt:0px";
                    }
                });

                b.define("load", (i = false) => {
                    const s = (b.get("src") ?? "").trim();
                    if (!s) return;
                    if (i) b.root.show(true);

                    const url = new URL(s.startsWith("http") ? s : window.location.origin + (s.startsWith("/") ? s : "/" + s));
                    const sp = new URLSearchParams(url.search);
                    sp.set("handler", "api");
                    sp.set("server", b.root.server);
                    const np = url.pathname + "?" + sp.toString();

                    if (b.has("refresh") || np !== op) {
                        b.toggle("loading", true);
                        xml.get(np).then((r) => {
                            if (r !== undefined) {
                                if (b.id && b.root.typeModal() === undefined) {
                                    const pageUrl = new URL(window.location.href);
                                    pageUrl.searchParams.set(b.id, s);
                                    history.replaceState(null, "", pageUrl.pathname + pageUrl.search + pageUrl.hash);
                                }
                                d.injectHtml(b.root, r);
                                op = np;
                            }
                        }).finally(() => b.toggle("loading", false));
                    }
                });

                b.observe("src", () => b.root.load(true));
                const query = new URLSearchParams(location.search);
                if (b.id && query.has(b.id)) b.root.src = query.get(b.id);
                else if (b.has("src")) b.root.load(false);
            }
        })
    }));

    const role = (b.get("as") || "partial").toLowerCase();
    (d.as[role] ?? d.as.partial)(b);
});




xml.reg("xml-form", "form", (b = xml.ref) => {
    const d = (window.XML_FORM ||= Object.freeze({
        clearSvg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="#70757a"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>',
        micSvg: '<svg width="20" height="20" viewBox="0 0 24 24"><path fill="#4285f4" d="m12 15c1.66 0 3-1.31 3-2.97v-7.02c0-1.66-1.34-3.01-3-3.01s-3 1.34-3 3.01v7.02c0 1.66 1.34 2.97 3 2.97z"/><path fill="#34a853" d="m11 18.08h2v3.92h-2z"/><path fill="#fbbc04" d="m7.05 16.87c-1.27-1.33-2.05-2.83-2.05-4.87h2c0 1.45 0.56 2.42 1.47 3.38v0.32l-1.15 1.18z"/><path fill="#ea4335" d="m12 16.93a4.97 5.25 0 0 1 -3.54 -1.55l-1.41 1.49c1.26 1.34 3.02 2.13 4.95 2.13 3.87 0 6.99-2.92 6.99-7h-1.99c0 2.92-2.24 4.93-5 4.93z"/></svg>',
        searchSvg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="#5f6368"><path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>',
        decodeHtml(str) {
            if (!str || !str.includes("&")) return str || "";
            const ta = document.createElement("textarea");
            ta.innerHTML = str;
            return ta.value;
        },
        as: Object.freeze({
            search: (b) => {
                const api = window.api || {};
                const voiceLang = (b.get("lang") || "en-US").trim();

                b.ui = "d:flex; flex:0 0 auto; ai:center; ht:44px; mt:10px; wd:fill; order:4; bg-color:#ffffff; bd:1px solid #dfe1e5; bdr:24px; box-shadow:0 2px 5px 1px rgba(64,60,67,0.12); ff:english; txn:box-shadow 0.2s ease, border-color 0.2s ease | :hover@box-shadow:0 2px 8px 1px rgba(64,60,67,0.22); bd-color:transparent | :focus-within@box-shadow:0 2px 8px 1px rgba(64,60,67,0.24); bd-color:transparent";
                b.sm = "order:2; width:52%; mt:0px";
                b.md = "width:58%; max-wd:692px; ht:46px";
                b.id = b.id || "search";

                let tb = null, clearEl = null, sepEl = null;
                const syncClear = () => {
                    const hasText = Boolean(tb?.value?.length);
                    if (clearEl) clearEl.root.style.display = hasText ? "flex" : "none";
                    if (sepEl) sepEl.root.style.display = hasText ? "block" : "none";
                };

                const runSearch = () => {
                    const query = tb?.value.trim();
                    if (!query) return;
                    const url = new URL(api.searchPath || "/", window.location.origin);
                    url.searchParams.set("q", query);
                    location.href = url.pathname + "?" + url.searchParams.toString();
                };

                // 1. Search Magnifying Glass Icon at Start (Left)
                b.append("div", (s = xml.ref) => {
                    s.ui = "d:flex; ai:center; jc:center; cursor:pointer; wd:36px; ht:36px; bdr:50%; ml:8px; mr:4px; flex-shrink:0 | :hover@bg-color:#f1f3f4";
                    s.set("title", "Search");
                    s.adjacent("afterbegin", d.searchSvg);
                    s.click((e) => { e.preventDefault(); runSearch(); });
                });

                // 2. Search Input Field
                b.append("input", (i = xml.ref) => {
                    tb = i;
                    i.name = "q";
                    i.placeholder = api.placeHolder ?? "Ask Tpicsa";
                    i.value = d.decodeHtml(api.searchValue);
                    i.set("autocomplete", "off");
                    i.ui = "fs:16px; fw:400; lh:24px; ff:english; color:#202124 !important; bg-color:transparent; bd:none !important; ol:none !important; min-wd:0px; width:fill | ::placeholder@fw:400; color:#70757a; fs:15px; ff:english";
                    i.listen("input", syncClear);
                    b.define("searchValue", (v) => { i.value = v ?? ""; syncClear(); });
                    b.define("execute", runSearch);
                });

                // 3. Clear (`×`) Button
                b.append("div", (c = xml.ref) => {
                    clearEl = c;
                    c.ui = "d:none; ai:center; jc:center; cursor:pointer; color:#70757a; wd:28px; ht:28px; bdr:50%; mi:6px; flex-shrink:0 | :hover@bg-color:#f1f3f4";
                    c.adjacent("afterbegin", d.clearSvg);
                    c.click((e) => {
                        e.preventDefault();
                        if (tb) { tb.value = ""; syncClear(); tb.root.focus(); }
                    });
                });

                // 4. Vertical Divider
                b.append("div", (sep = xml.ref) => {
                    sepEl = sep;
                    sep.ui = "d:none; ht:26px; wd:1px; bg-color:#dadce0; flex-shrink:0";
                });

                // 5. Voice Search Mic Button (Right)
                b.append("div", (m = xml.ref) => {
                    m.ui = "d:flex; ai:center; jc:center; cursor:pointer; wd:34px; ht:34px; bdr:50%; ml:6px; mr:10px; flex-shrink:0 | :hover@bg-color:#f1f3f4";
                    m.set("title", `Search by voice (${voiceLang})`);
                    m.adjacent("afterbegin", d.micSvg);

                    let listening = false;
                    m.click(() => {
                        const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
                        if (!SpeechRec) { xml.alert("Speech-To-Text feature is not supported on your device."); return; }
                        if (listening) return;

                        const recognition = new SpeechRec();
                        recognition.lang = voiceLang;
                        recognition.interimResults = false;
                        listening = true;
                        m.ui = "bg-color:#fce8e6";

                        recognition.onresult = (ev) => {
                            listening = false;
                            m.ui = "bg-color:transparent";
                            if (tb) { tb.value = ev.results[0][0].transcript; syncClear(); }
                            runSearch();
                        };
                        recognition.onerror = recognition.onend = () => {
                            listening = false;
                            m.ui = "bg-color:transparent";
                        };
                        recognition.start();
                    });
                });

                syncClear();
                b.submit((e) => { e.preventDefault(); runSearch(); });
            },

            api: (b = xml.ref) => {
                b.ui = "bdr:8px; ff:english";
                b.root.enctype = "multipart/form-data";
                b.name = b.uid;
                b.set("autocomplete", "off");
                b.listen("submit", (e) => { e.preventDefault(); });

                b.define("empty", () => {
                    const els = b.root.elements;
                    for (let i = 0; i < els.length; i++) {
                        const x = els[i];
                        if (x.hasAttribute("lock")) continue;
                        if (x.nodeName === "INPUT" && x.type !== "hidden") {
                            if (x.type === "radio" || x.type === "checkbox") x.checked = false;
                            else x.value = "";
                        } else if (x.nodeName === "TEXTAREA") {
                            x.value = "";
                        }
                    }
                    b.queryAll('[is="input-select"][as="select"]').forEach((sel) => {
                        if (!sel.hasAttribute("lock")) { sel.value = ""; sel.display = ""; }
                    });
                });
            }
        })
    }));

    d.as[b.get("as") || "api"]?.(b);
});



xml.reg("xml-frame", "iframe", (b = xml.ref) => {
    const d = (window.XML_FRAME ||= Object.freeze({
        ytEmbed: "https://www." + "://youtube-nocookie.com",
        docsHost: "docs." + "google.com",
        mapsEmbed: "https://maps." + "://google.com",
        layout: Object.freeze({
            default: (b) => { b.ui = "d:block; wd:100%; ht:480px; bdr:8px; bg-color:#f8f9fa; overflow:hidden"; },
            full: (b) => { b.ui = "d:block; wd:100%; ht:100vh; bdr:0px; bg-color:#ffffff; overflow:auto"; },
            fit: (b) => { b.ui = "d:block; wd:100%; aspect-ratio:16/9; ht:auto; bdr:8px; bg-color:#f8f9fa; overflow:hidden"; },
            scroll: (b) => { b.ui = "d:block; wd:100%; ht:600px; bdr:8px; bg-color:#ffffff; overflow:auto"; }
        }),
        as: Object.freeze({
            auto: (b) => {
                const raw = (b.get("src") || "").trim();
                const low = raw.toLowerCase();
                if (b.has("vid") || low.includes("youtube.com") || low.includes("youtu.be")) return d.as.youtube(b);
                if (low.endsWith(".pdf") || low.includes(".pdf?")) return d.as.pdf(b);
                if (low.includes(d.docsHost)) return d.as.docs(b);
                if (low.includes("://google.com") || low.includes("maps.google.com") || b.has("query") || b.has("lat")) return d.as.map(b);
            },
            youtube: (b) => {
                let vid = (b.get("vid") || "").trim();
                if (!vid) {
                    const m = (b.get("src") || "").match(/(?:youtu\.be\/|v=|\/embed\/|\/shorts\/)([a-zA-Z0-9_-]{11})/);
                    vid = m ? m[1] : "";
                }
                if (!b.has("layout")) d.layout.fit(b);
                b.ui = "bg-color:#000000";
                b.set("allow", "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share");
                b.set("referrerpolicy", "strict-origin-when-cross-origin");
                b.root.allowFullscreen = true;
                if (vid) {
                    const params = new URLSearchParams({ rel: "0", modestbranding: "1" });
                    if (b.has("autoplay")) params.set("autoplay", "1");
                    if (b.has("start")) params.set("start", b.get("start"));
                    b.root.src = `${d.ytEmbed}${encodeURIComponent(vid)}?${params.toString()}`;
                }
            },
            pdf: (b) => {
                const raw = (b.get("src") || "").trim();
                if (!b.has("layout")) b.ui = "ht:680px";
                if (raw) {
                    const toolbar = b.has("clean") ? "#toolbar=0&navpanes=0" : "#view=FitH";
                    b.root.src = raw.includes("#") ? raw : raw + toolbar;
                }
            },
            docs: (b) => {
                const raw = (b.get("src") || "").trim();
                if (!b.has("layout")) b.ui = "ht:680px";
                if (raw) {
                    const url = new URL(raw, window.location.origin);
                    if (url.hostname === d.docsHost && !url.pathname.includes("/preview") && !url.pathname.includes("/pub") && !url.searchParams.has("embedded")) {
                        url.pathname = url.pathname.replace(/\/(edit|view).*$/, "/preview");
                        b.root.src = url.toString();
                    }
                }
            },
            map: (b) => {
                const raw = (b.get("src") || "").trim();
                if (!b.has("layout")) b.ui = "ht:380px";
                b.set("referrerpolicy", "no-referrer-when-downgrade");
                if (!raw) {
                    const q = (b.get("query") || (b.has("lat") && b.has("lng") ? `${b.get("lat")},${b.get("lng")}` : "Bhopal, Madhya Pradesh")).trim();
                    const z = encodeURIComponent(b.get("zoom") || "14");
                    b.root.src = `${d.mapsEmbed}?q=${encodeURIComponent(q)}&z=${z}&output=embed`;
                }
            }
        })
    }));

    if (!b.has("loading")) b.set("loading", "lazy");

    const layoutName = (b.get("layout") || "default").toLowerCase();
    (d.layout[layoutName] ?? d.layout.default)(b);

    const hasBorder = b.get("border") !== "false" && !b.has("borderless");
    b.ui = hasBorder ? "bd:1px solid #dadce0" : "bd:none";
    b.root.frameBorder = "0";

    const mode = (b.get("as") || "auto").toLowerCase();
    d.as[mode]?.(b);

    b.define("pushUpdate", (nextSrc) => {
        if (!nextSrc) return;
        b.set("src", String(nextSrc));
        d.as[mode]?.(b);
    });
});



xml.reg("xml-image", "img", (b = xml.ref) => {
    const d = (window.XML_IMAGE ||= Object.freeze({
        cdnBase: "https://cdn.jsdelivr.net/gh/tpicsa/web@images",
        fallbackUrl: "https://cdn.jsdelivr.net/gh/tpicsa/web@images/resx/fallback.png",
        radiusMap: Object.freeze({ default: "8px", plain: "0px", round: "12px", circle: "50%", avatar: "50%", thumb: "8px", banner: "8px", contain: "8px" }),
        as: Object.freeze({
            default: (b) => { b.ui = "d:block; object-fit:cover; wd:fill; bdr:8px; bg-color:#f8f9fa"; },
            plain: (b) => { b.ui = "d:block; object-fit:cover; wd:fill; bdr:0px; bg-color:#f8f9fa"; },
            round: (b) => { b.ui = "d:block; object-fit:cover; wd:fill; bdr:12px; bd:1px solid #dadce0; bg-color:#f8f9fa"; },
            circle: (b) => { b.ui = "d:block; object-fit:cover; aspr:1/1; bdr:50%; bg-color:#f8f9fa"; },
            avatar: (b) => { b.ui = "d:block; object-fit:cover; wd:36px; ht:36px; aspr:1/1; bdr:50%; bd:1px solid #dadce0; bg-color:#f1f3f4"; },
            thumb: (b) => { b.ui = "d:block; object-fit:cover; wd:96px; ht:72px; aspr:4/3; bdr:8px; bd:1px solid #dadce0; bg-color:#f8f9fa"; },
            banner: (b) => { b.ui = "d:block; object-fit:cover; wd:100%; aspr:16/9; bdr:8px; bd:1px solid #dadce0; bg-color:#f8f9fa"; },
            contain: (b) => { b.ui = "d:block; object-fit:contain; wd:fill; bg-color:#f8f9fa; bdr:8px"; }
        }),
        resolveCdn(val) {
            const s = String(val ?? "").trim();
            if (!s) return "";
            return /^(https?:|data:|blob:)/i.test(s) ? s : d.cdnBase + (s.startsWith("/") ? s : "/" + s);
        }
    }));

    b.set("referrerpolicy", "no-referrer");
    if (!b.has("eager") && !b.has("loading")) b.set("loading", "lazy");
    if (!b.has("decoding")) b.set("decoding", "async");

    const shape = (b.get("as") || b.get("shape") || "default").toLowerCase();
    const overlayText = (b.get("text") || "").trim();

    if (!b.has("alt")) {
        b.root.alt = overlayText || b.get("type") || shape;
    }

    // 1. Resolve `cdn` attribute or keep standard `src`
    if (b.has("cdn")) {
        const resolved = d.resolveCdn(b.get("cdn"));
        if (resolved) b.root.src = resolved;
        b.remove("cdn");
    }

    // 2. Apply Google Native shape preset, optional aspect-ratio, and optional hover zoom
    (d.as[shape] ?? d.as.default)(b);

    const ratio = (b.get("ratio") || "").trim();
    if (ratio) b.ui = `aspr:${ratio}`;

    if (b.has("zoom")) {
        b.ui = "txn:transform 0.25s ease | :hover@transform:scale(1.03)";
    }

    // 3. Safe one-time image fallback on broken URL
    b.root.addEventListener("error", () => {
        if (b.root.dataset.err) return;
        b.root.dataset.err = "1";
        b.root.src = (b.get("fallback") || d.fallbackUrl).trim();
    });

    // 4. Overlay text badge/caption (`text="..."` + optional `text-style="..."`)
    let captionEl = null;
    if (overlayText && b.root.parentElement) {
        const wrap = document.createElement("div");
        const bdr = d.radiusMap[shape] || "8px";
        wrap.style.cssText = `position:relative;display:inline-block;width:${shape === "avatar" || shape === "thumb" ? "fit-content" : "100%"};border-radius:${bdr};overflow:hidden;vertical-align:middle`;
        b.root.parentElement.insertBefore(wrap, b.root);
        wrap.appendChild(b.root);

        captionEl = document.createElement("div");
        captionEl.textContent = overlayText;
        captionEl.style.cssText = "position:absolute;left:0;right:0;bottom:0;padding:22px 14px 10px 14px;background:linear-gradient(to top,rgba(32,33,36,0.82) 0%,rgba(32,33,36,0.42) 60%,transparent 100%);color:#ffffff;font-family:'Google Sans',english,sans-serif;font-size:14px;font-weight:500;line-height:1.35;pointer-events:none;" + (b.get("text-style") || "");
        wrap.appendChild(captionEl);
    }

    // 5. Dynamic `pushUpdate(newSrcOrCdnPath, newOverlayText)`
    b.define("pushUpdate", (nextSrc, nextText) => {
        if (nextSrc) {
            delete b.root.dataset.err;
            const resolved = d.resolveCdn(nextSrc);
            if (resolved) b.root.src = resolved;
        }
        if (nextText !== undefined && captionEl) {
            captionEl.textContent = String(nextText);
        }
    });
});



xml.reg("input-text", "input", (b = xml.ref) => {
    const d = (window.XML_INPUT ||= Object.freeze({
        ytThumb: "https://i." + "://ytimg.com",
        clearSvg: '<svg width="16" height="16" viewBox="0 0 24 24" fill="#5f6368"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>',
        as: Object.freeze({
            default: (b) => { b.ui = "pd:8px 14px; bdr:4px; bg-color:#ffffff; bd:1px solid #dadce0 | :hover:not(:focus):not(:disabled)@bd-color:#bdc1c6 | :focus@bd:1.5px solid #1a73e8; pd:7.5px 13.5px"; },
            round: (b) => { b.ui = "pd:8px 14px; bdr:8px; bg-color:#ffffff; bd:1px solid #dadce0 | :hover:not(:focus):not(:disabled)@bd-color:#bdc1c6 | :focus@bd:1.5px solid #1a73e8; pd:7.5px 13.5px"; },
            pill: (b) => { b.ui = "pd:8px 18px; bdr:9999px; bg-color:#ffffff; bd:1px solid #dadce0; box-shadow:0 1px 3px rgba(32,33,36,0.08) | :hover:not(:focus):not(:disabled)@box-shadow:0 1px 6px rgba(32,33,36,0.16) | :focus@bd:1.5px solid #1a73e8; pd:7.5px 17.5px"; },
            filled: (b) => { b.ui = "pd:9px 14px; bdr:4px 4px 0px 0px; bg-color:#f1f3f4; bd:none; bb:1px solid #5f6368 | :hover:not(:focus):not(:disabled)@bg-color:#e8eaed | :focus@bg-color:#e8eaed; bb:2px solid #1a73e8; pb:8px"; },
            underline: (b) => { b.ui = "pd:8px 2px; bdr:0px; bg-color:transparent; bd:none; bb:1px solid #dadce0 | :hover:not(:focus):not(:disabled)@bb-color:#5f6368 | :focus@bb:2px solid #1a73e8; pb:7px"; },
            plain: (b) => { b.ui = "pd:8px 12px; bdr:4px; bg-color:transparent; bd:none"; }
        }),
        size: Object.freeze({
            sm: (b) => { b.ui = "min-ht:34px; pd:5px 12px; fs:14px"; },
            md: (b) => { b.ui = "min-ht:40px; fs:15px"; },
            lg: (b) => { b.ui = "min-ht:46px; pd:11px 16px; fs:16px"; }
        }),
        type: Object.freeze({
            checkbox: (b) => { b.ui = "d:inline-block; wd:18px; ht:18px; accent-color:#1a73e8; cursor:pointer; va:middle"; },
            radio: (b) => { b.ui = "d:inline-block; wd:18px; ht:18px; accent-color:#1a73e8; cursor:pointer; va:middle"; },
            file: (b) => { b.ui = "cursor:pointer | ::file-selector-button@d:none"; },
            hidden: (b) => { b.ui = "d:none"; }
        })
    }));

    const inputType = (b.type || "text").toLowerCase();
    const isCheck = inputType === "checkbox" || inputType === "radio";
    const shape = b.has("outline") ? "plain" : (b.get("as") || "default");
    let vChange = false;
    let vState = !b.has("error");
    let syncClr = null;

    const applyErrorVisual = (hasErr) => {
        vState = !hasErr;
        if (isCheck || inputType === "hidden") return;
        if (hasErr) {
            b.ui = shape === "underline" || shape === "filled"
                ? "bb:2px solid #d93025"
                : "bd:1.5px solid #d93025; pd:7.5px 13.5px";
        } else {
            (d.as[shape] ?? d.as.default)(b);
            (d.size[b.get("size") || "md"] ?? d.size.md)(b);
        }
    };

    if (isCheck) {
        d.type[inputType](b);
        if (b.has("value")) b.root.checked = b.get("value") === "true";
    } else if (inputType === "hidden") {
        d.type.hidden(b);
    } else {
        b.ui = "d:block; wd:fill; box-sizing:border-box; ol:none; ff:english; fs:15px; fw:400; color:#202124; lh:1.5; txn:border-color 0.15s ease, box-shadow 0.15s ease, background-color 0.15s ease | ::placeholder@fs:14px; fw:400; color:#5f6368; ff:english | :disabled@bg-color:#f8f9fa; color:#80868b; bd-color:#e8eaed; cursor:not-allowed | :read-only@bg-color:#f8f9fa; color:#5f6368";
        b.set("autocomplete", b.get("autocomplete") || "off");

        (d.as[shape] ?? d.as.default)(b);
        (d.size[b.get("size") || "md"] ?? d.size.md)(b);
        d.type[inputType]?.(b);

        if (b.has("clearable")) {
            b.ui = "pr:36px";
            b.adjacent("afterend", `<span data-inp-clr-anchor style="position:relative;display:block;width:100%;height:0;overflow:visible;pointer-events:none"><button type="button" data-inp-clr aria-label="Clear" style="display:none;position:absolute;right:8px;bottom:8px;width:24px;height:24px;border-radius:50%;border:none;background:transparent;align-items:center;justify-content:center;cursor:pointer;pointer-events:auto;transition:background-color 0.12s ease">${d.clearSvg}</button></span>`);
            const clrBtn = b.root.nextElementSibling.querySelector("[data-inp-clr]");
            syncClr = () => { clrBtn.style.display = b.value && !b.root.disabled && !b.root.readOnly ? "inline-flex" : "none"; };
            clrBtn.addEventListener("mouseenter", () => { clrBtn.style.backgroundColor = "#f1f3f4"; });
            clrBtn.addEventListener("mouseleave", () => { clrBtn.style.backgroundColor = "transparent"; });
            clrBtn.addEventListener("mousedown", (e) => e.preventDefault());
            clrBtn.addEventListener("click", () => {
                b.value = "";
                syncClr();
                b.root.focus();
                b.root.dispatchEvent(new Event("input", { bubbles: true }));
            });
            b.listen("input", syncClr);
            syncClr();
        }
    }

    b.define("pushUpdate", (t) => {
        if (t !== undefined && t !== null) {
            b.value = t.toString();
            syncClr?.();
        }
    });

    b.define("error", (flag = true) => {
        applyErrorVisual(Boolean(flag));
    });

    if (!vState) applyErrorVisual(true);

    const post = () => {
        if (vChange && b.has("action")) {
            vChange = false;
            b.root.post().then((r) => {
                if (!r) return;
                if (typeof r.action === "string" && r.action) eval(r.action);
                if (typeof r.status === "boolean") applyErrorVisual(!r.status);
            });
        }
    };

    if (!isCheck) {
        b.listen("input", () => {
            vChange = true;
            if (!vState) applyErrorVisual(false);
        });
        b.change(() => {
            if (b.has("action")) post();
            if (b.has("preview")) {
                const p = xml.id(b.get("preview") || "preview");
                if (p && b.value) p.src = `${d.ytThumb}${encodeURIComponent(b.value.trim())}/hq720.jpg`;
            }
        });
    } else {
        b.click(() => {
            vChange = true;
            if (b.has("action")) post();
        });
    }

    if (b.has("action")) {
        window.addEventListener("beforeunload", () => { if (vChange) post(); });
    }
});


xml.reg("input-area", "textarea", (b = xml.ref) => {
    const d = (window.XML_AREA ||= Object.freeze({
        micSvg: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5C8 2.79086 9.79086 1 12 1C14.2091 1 16 2.79086 16 5V12C16 14.2091 14.2091 16 12 16C9.79086 16 8 14.2091 8 12V5Z"/><path d="M6.25 11.8438V12C6.25 13.525 6.8558 14.9875 7.93414 16.0659C9.01247 17.1442 10.475 17.75 12 17.75C13.525 17.75 14.9875 17.1442 16.0659 16.0659C17.1442 14.9875 17.75 13.525 17.75 12V11.8438C17.75 11.2915 18.1977 10.8438 18.75 10.8438H19.25C19.8023 10.8438 20.25 11.2915 20.25 11.8437V12C20.25 14.188 19.3808 16.2865 17.8336 17.8336C16.5842 19.0831 14.9753 19.8903 13.25 20.1548V22C13.25 22.5523 12.8023 23 12.25 23H11.75C11.1977 23 10.75 22.5523 10.75 22V20.1548C9.02471 19.8903 7.41579 19.0831 6.16637 17.8336C4.61919 16.2865 3.75 14.188 3.75 12V11.8438C3.75 11.2915 4.19772 10.8438 4.75 10.8438H5.25C5.80228 10.8438 6.25 11.2915 6.25 11.8438Z"/></svg>',
        escapeHtml(str) {
            return String(str ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
        },
        formatYouTubeText(raw, tagBase = "/search?q=") {
            return d.escapeHtml(raw || "")
                .replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" rel="noopener noreferrer" style="color:#1a73e8;text-decoration:none">$1</a>')
                .replace(/(^|[\s>])#([a-zA-Z0-9_\u0900-\u097F]+)/g, (_, lead, tag) => `${lead}<a href="${tagBase}${encodeURIComponent("#" + tag)}" style="color:#1a73e8;font-weight:500;text-decoration:none">#${tag}</a>`);
        },
        extractTags(raw) {
            if (!raw) return [];
            const matches = raw.match(/#[a-zA-Z0-9_\u0900-\u097F]+/g) || [];
            return [...new Set(matches.map((t) => t.toLowerCase()))];
        },
        as: Object.freeze({
            fixed: (b) => { b.ui = `ht:${(b.get("ht") || "112px").trim()}`; },
            auto: (b) => {
                b.ui = `min-ht:${(b.get("min-ht") || "84px").trim()}; max-ht:${(b.get("max-ht") || "360px").trim()}`;
                const resize = () => {
                    b.root.style.height = "auto";
                    b.root.style.height = b.root.scrollHeight + "px";
                };
                b.listen("input", resize);
                xml.ready(resize);
            },
            notes: (b) => {
                b.ui = `min-ht:${(b.get("min-ht") || "140px").trim()}; pd:12px 16px; bdr:8px; bg-color:#f8f9fa; lh:1.7 | :focus@bg-color:#ffffff`;
            },
            youtube: (b, rawText) => {
                b.root.readOnly = true;
                b.ui = "d:none";
                const tagBase = b.get("tag-url") || "/search?q=";
                b.adjacent("afterend", `<div style="background:#f1f3f4;border-radius:12px;padding:12px 14px;font-family:'Google Sans',english,sans-serif;font-size:14px;line-height:1.6;color:#202124;cursor:pointer;transition:background-color 0.15s ease"><div data-yt-body style="white-space:pre-wrap;word-break:break-word;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden"></div><span data-yt-toggle style="display:inline-block;margin-top:6px;font-size:13.5px;font-weight:500;color:#202124;user-select:none">...more</span></div>`);

                const card = b.root.nextElementSibling;
                const bodyEl = card.querySelector("[data-yt-body]");
                const toggleEl = card.querySelector("[data-yt-toggle]");
                bodyEl.innerHTML = d.formatYouTubeText(rawText, tagBase);

                let expanded = false;
                const setExpanded = (state) => {
                    expanded = state;
                    bodyEl.style.display = expanded ? "block" : "-webkit-box";
                    bodyEl.style.webkitLineClamp = expanded ? "unset" : "3";
                    toggleEl.textContent = expanded ? "Show less" : "...more";
                    card.style.cursor = expanded ? "default" : "pointer";
                };

                card.addEventListener("click", (e) => { if (e.target.tagName !== "A" && !expanded) setExpanded(true); });
                toggleEl.addEventListener("click", (e) => { e.stopPropagation(); setExpanded(!expanded); });
                b.define("pushUpdate", (t) => {
                    if (t != null) {
                        const val = t.toString();
                        b.value = val;
                        bodyEl.innerHTML = d.formatYouTubeText(val, tagBase);
                    }
                });
            }
        })
    }));

    const role = b.get("as") || "fixed";
    const init = () => {
        const initialVal = b.has("value") ? b.get("value") : (b.root.value || b.root.textContent || "");
        b.value = initialVal;

        if (role === "youtube") {
            d.as.youtube(b, initialVal);
            b.define("tags", () => d.extractTags(b.value));
            return;
        }

        let vChange = false, vState = !b.has("error");
        const hasRec = b.has("recordable");
        const borderIdle = b.has("outline") ? "bd:none" : "bd:1px solid #dadce0";
        const changeState = (isFocused) => {
            b.ui = isFocused
                ? `bd:1.5px solid #1a73e8; pd:9.5px ${hasRec ? "41.5px" : "13.5px"} 9.5px 13.5px`
                : vState
                    ? `${borderIdle}; pd:10px ${hasRec ? "42px" : "14px"} 10px 14px`
                    : `bd:1.5px solid #d93025; pd:9.5px ${hasRec ? "41.5px" : "13.5px"} 9.5px 13.5px`;
        };

        b.ui = "d:block; box-sizing:border-box; ol:none; ff:english; fs:15px; color:#202124; bg-color:#ffffff; fw:400; pd:10px 14px; bdr:4px; wd:fill; overflow-x:hidden; overflow-y:auto; scrollbar-width:thin; scrollbar-color:#dadce0 #f8f9fa; resize:none; lh:1.6; txn:border-color 0.15s ease, background-color 0.15s ease | :hover:not(:focus):not(:disabled)@bd-color:#bdc1c6 | ::placeholder@fs:14px; ff:english; color:#5f6368 | :disabled@bg-color:#f8f9fa; color:#80868b; bd-color:#e8eaed; cursor:not-allowed | :read-only@bg-color:#f8f9fa; color:#5f6368";
        b.set("autocomplete", "off");
        d.as[role]?.(b);
        changeState(false);
        let tagBar = null;
        const syncTags = () => {
            if (!tagBar) return;
            const list = d.extractTags(b.value);
            tagBar.style.display = list.length ? "flex" : "none";
            tagBar.innerHTML = list.length ? list.map((tag) => `<span style="display:inline-flex;align-items:center;padding:2px 10px;border-radius:9999px;background:#e8f0fe;color:#1967d2;font-family:'Google Sans',english,sans-serif;font-size:12.5px;font-weight:500">${d.escapeHtml(tag)}</span>`).join("") : "";
        };

        if (b.has("tags")) {
            b.adjacent("afterend", '<div style="display:none;flex-wrap:wrap;gap:6px;margin-top:8px"></div>');
            tagBar = b.root.nextElementSibling;
            syncTags();
        }

        b.define("tags", () => d.extractTags(b.value));
        b.define("pushUpdate", (t) => { if (t != null) { b.value = t.toString(); syncTags(); } });
        b.define("error", (flag = true) => { vState = !flag; changeState(false); });

        const post = () => {
            if (vChange && b.has("action")) {
                vChange = false;
                b.root.post().then((r) => {
                    if (r) {
                        if (r.action) eval(r.action);
                        if (typeof r.status === "boolean") vState = r.status;
                        changeState(false);
                    }
                });
            }
        };

        if (hasRec) {
            const recLang = (b.get("recordable") || "").trim() || (b.root.closest?.("[lang='hi']") ? "hi-IN" : "en-IN");
            b.adjacent("afterend", `<div data-rec-anchor style="position:relative;width:100%;height:0;overflow:visible;pointer-events:none"><button type="button" data-rec-btn title="Voice input (${recLang})" style="display:inline-flex;position:absolute;right:8px;bottom:8px;z-index:5;pointer-events:auto;align-items:center;justify-content:center;width:28px;height:28px;border-radius:50%;border:none;background:#f1f3f4;color:#5f6368;cursor:pointer;box-shadow:0 1px 3px rgba(32,33,36,0.18);transition:background-color 0.15s ease,color 0.15s ease">${d.micSvg}</button></div>`);

            const micBtn = b.root.nextElementSibling.querySelector("[data-rec-btn]");
            let listening = false, recognition = null;

            const resetMic = () => {
                listening = false;
                micBtn.style.backgroundColor = "#f1f3f4";
                micBtn.style.color = "#5f6368";
            };

            micBtn.addEventListener("mousedown", (e) => e.preventDefault());
            micBtn.addEventListener("click", (e) => {
                e.preventDefault();
                if (b.root.disabled || b.root.readOnly) return;
                const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
                if (!SpeechRec) {
                    xml.alert("Speech-To-Text feature is not supported on your device.");
                    return;
                }

                if (listening && recognition) {
                    recognition.stop();
                    resetMic();
                    return;
                }

                recognition = new SpeechRec();
                recognition.lang = recLang;
                recognition.interimResults = false;
                recognition.maxAlternatives = 1;
                listening = true;
                micBtn.style.backgroundColor = "#fce8e6";
                micBtn.style.color = "#d93025";

                recognition.onresult = (ev) => {
                    const spoken = ev.results?.[0]?.[0]?.transcript?.trim();
                    if (spoken) {
                        const cur = b.value;
                        b.value = cur ? cur.replace(/\s+$/, "") + " " + spoken : spoken;
                        vChange = true;
                        b.root.dispatchEvent(new Event("input", { bubbles: true }));
                        b.root.focus();
                        if (b.has("action")) post();
                    }
                };
                recognition.onerror = () => resetMic();
                recognition.onend = () => resetMic();
                try {
                    recognition.start();
                } catch {
                    resetMic();
                }
            });
        }

        b.listen("input", () => {
            vChange = true;
            if (!vState) { vState = true; changeState(true); }
            syncTags();
        });
        b.focus(() => { if (!b.root.readOnly) changeState(true); });
        b.blur(() => changeState(false));
        b.change(() => { if (b.has("action")) post(); });
        if (b.has("action")) {
            window.addEventListener("beforeunload", () => { if (vChange) post(); });
        }
    };

    if (b.has("value") || b.root.textContent.trim()) init();
    else xml.ready(init);
});



xml.reg("input-select", "div", (b = xml.ref) => {
    const d = (window.XML_SELECT ||= Object.freeze({
        chevronSvg: '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M7 10l5 5 5-5z"/></svg>',
        checkSvg: '<svg width="16" height="16" viewBox="0 0 24 24" fill="#1a73e8"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>',
        as: Object.freeze({
            select: (b) => {
                let vState = !b.has("error"), isOpen = false, child = null, activeIndex = -1;
                const isSearchable = b.has("searchable");
                const showCheckIcon = b.has("icon") && b.get("icon") !== "false";

                b.ui = "pos:relative; d:block; wd:fill; box-sizing:border-box; bdr:4px; bd:1px solid #dadce0; cursor:pointer; bg-color:#ffffff; ff:english; txn:border-color 0.15s ease, box-shadow 0.15s ease | :hover:not(:focus-within)@bd-color:#bdc1c6";

                const changeState = (focused) => {
                    if (b.has("readonly")) return;
                    b.ui = focused
                        ? "bd:1.5px solid #1a73e8; box-shadow:0 1px 4px rgba(26,115,232,0.14)"
                        : vState ? "bd:1px solid #dadce0; box-shadow:none" : "bd:1.5px solid #d93025; box-shadow:none";
                };

                b.adjacent("afterbegin", `<div data-sel-head style="display:flex;align-items:center;min-height:38px;box-sizing:border-box"><input type="hidden" data-sel-val /><input type="text" data-sel-disp autocomplete="off" /><span data-sel-icon style="display:flex;align-items:center;justify-content:center;width:28px;height:28px;margin-right:6px;color:#5f6368;flex-shrink:0;transition:transform 0.18s ease"></span></div>`);

                const head = b.root.firstElementChild;
                const vi = (b.vi = new xml(head.querySelector("[data-sel-val]")));
                const di = (b.di = new xml(head.querySelector("[data-sel-disp]")));
                const icEl = head.querySelector("[data-sel-icon]");

                vi.name = b.get("name") ?? vi.uid;
                vi.value = b.get("value") ?? "";
                if (b.has("required")) vi.root.required = true;
                if (b.has("lock")) vi.set("lock", "true");

                di.placeholder = b.get("placeholder") ?? "Please select";
                di.name = di.uid;
                di.value = b.get("display") ?? b.get("value") ?? "";
                di.ui = `bd:none !important; ol:none !important; lh:1.5; ff:english; fs:15px; fw:400; color:#202124; bg-color:transparent; wd:calc(100% - 34px); pd:7px 14px; flex-grow:1; bdr:4px; text-align:left; ${isSearchable ? "cursor:text; caret-color:#1a73e8;" : "cursor:pointer; caret-color:transparent;"} ${b.get("text-props") ?? ""} | ::placeholder@fs:14px; ff:english; color:#5f6368`;
                if (!isSearchable) di.root.readOnly = true;
                if (b.has("lock")) di.set("lock", "true");
                if (b.has("required")) di.root.required = true;
                icEl.innerHTML = d.chevronSvg;

                const getGroup = () => (child ||= b.query('[is="input-select"][as="group"], [is*="select-group"]'));
                const getOptions = () => [...b.queryAll('[is="input-select"][as="option"], [is*="select-option"]')];

                const filterOptions = (q) => {
                    const term = (q || "").trim().toLowerCase(), opts = getOptions();
                    let visibleCount = 0;

                    for (let i = 0; i < opts.length; i++) {
                        const opt = opts[i];
                        if (opt.dataset.emptyMsg) continue;
                        const match = !term || (opt.dataset.label || opt.textContent || "").toLowerCase().includes(term);
                        opt.style.display = match ? "flex" : "none";
                        if (match) visibleCount++;
                    }

                    const grp = getGroup();
                    if (!grp) return;
                    let emptyEl = grp.querySelector("[data-empty-msg]");
                    if (visibleCount === 0) {
                        if (!emptyEl) {
                            emptyEl = document.createElement("div");
                            emptyEl.dataset.emptyMsg = "1";
                            emptyEl.style.cssText = "padding:12px 14px;font-family:'Google Sans',english,sans-serif;font-size:13.5px;color:#5f6368;text-align:left";
                            emptyEl.textContent = "No matching options";
                            grp.appendChild(emptyEl);
                        }
                        emptyEl.style.display = "block";
                    } else if (emptyEl) {
                        emptyEl.style.display = "none";
                    }
                };

                const toggleMenu = (open) => {
                    if (b.has("readonly") || b.has("disabled")) return;
                    const grp = getGroup();
                    if (!grp) return;
                    isOpen = open;
                    grp.style.display = open ? "block" : "none";
                    icEl.style.transform = open ? "rotate(180deg)" : "rotate(0deg)";
                    changeState(open);

                    if (open && isSearchable) {
                        di.root.focus();
                        di.root.select();
                    } else if (!open && isSearchable) {
                        const matched = getOptions().find((o) => (o.getAttribute("value") ?? o.textContent.trim()) === vi.value);
                        if (matched) di.value = matched.dataset.label || matched.textContent.trim();
                        filterOptions("");
                    }
                };

                const highlightSelected = () => {
                    const curVal = vi.value, opts = getOptions();
                    for (let i = 0; i < opts.length; i++) {
                        const opt = opts[i], chk = opt.querySelector("[data-opt-chk]");
                        const val = opt.hasAttribute("value") ? opt.getAttribute("value") : (opt.dataset.label || opt.textContent.trim());
                        const selected = curVal !== "" && val === curVal;
                        opt.style.backgroundColor = selected ? "#e8f0fe" : "";
                        opt.style.color = selected ? "#1967d2" : "#202124";
                        opt.style.fontWeight = selected ? "500" : "400";
                        if (chk) {
                            chk.style.display = showCheckIcon ? "inline-flex" : "none";
                            chk.style.opacity = showCheckIcon && selected ? "1" : "0";
                        }
                    }
                };
                b.bind("display", () => di.value, (t) => { di.value = t; });
                b.bind("value", () => vi.value, (t) => { vi.value = t; highlightSelected(); });
                b.bind("group", () => getGroup(), () => { });
                b.bind("options", () => getOptions(), () => { });
                b.define("error", (flag = true) => { vState = !flag; changeState(false); });

                b.define("validateAction", () => {
                    if (b.has("action")) {
                        xml.disable(b.root, true);
                        b.root.post().then((r) => {
                            if (r) {
                                if (typeof r.status === "boolean") vState = r.status;
                                changeState(false);
                                if (r.action) eval(r.action);
                            }
                        }).finally(() => xml.disable(b.root, false));
                    }
                    if (b.has("change")) eval(b.get("change") ?? "");
                });

                b.define("validateOptions", () => {
                    const opts = getOptions();
                    for (let i = 0; i < opts.length; i++) {
                        const x = opts[i];
                        if (!x.dataset.label) x.dataset.label = x.textContent.trim();
                        if (x.hasAttribute("lock")) continue;

                        x.onclick = (ev) => {
                            ev.stopPropagation();
                            const label = x.dataset.label || x.textContent.trim();
                            vi.value = x.hasAttribute("value") ? x.getAttribute("value") : label;
                            di.value = label;
                            highlightSelected();
                            toggleMenu(false);

                            if (b.has("href")) {
                                const path = b.get("href") ?? location.pathname;
                                const param = encodeURIComponent(b.get("name") || "q");
                                location.href = `${location.origin}${path}?${param}=${encodeURIComponent(vi.value)}`;
                            } else {
                                b.root.validateAction();
                            }
                        };
                    }
                    highlightSelected();
                });

                b.define("pushUpdate", async (data) => {
                    vi.value = "";
                    di.value = "";
                    const grp = getGroup();
                    if (grp && typeof grp.pushUpdate === "function") {
                        await grp.pushUpdate(data);
                        b.root.validateOptions();
                    }
                });

                if (isSearchable) {
                    di.listen("input", () => { if (!isOpen) toggleMenu(true); filterOptions(di.value); });
                }

                di.listen("keydown", (e) => {
                    const visibleOpts = getOptions().filter((o) => o.style.display !== "none" && !o.hasAttribute("lock"));
                    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                        e.preventDefault();
                        if (!isOpen) toggleMenu(true);
                        const step = e.key === "ArrowDown" ? 1 : visibleOpts.length - 1;
                        activeIndex = (activeIndex + step) % Math.max(1, visibleOpts.length);
                        visibleOpts.forEach((o, idx) => (o.style.backgroundColor = idx === activeIndex ? "#f1f3f4" : ""));
                        visibleOpts[activeIndex]?.scrollIntoView({ block: "nearest" });
                    } else if (e.key === "Enter" && isOpen && visibleOpts[activeIndex]) {
                        e.preventDefault();
                        visibleOpts[activeIndex].click();
                    } else if (e.key === "Escape" && isOpen) {
                        e.preventDefault();
                        toggleMenu(false);
                    }
                });

                head.addEventListener("click", (e) => {
                    e.stopPropagation();
                    if (!(isSearchable && e.target === di.root && isOpen)) toggleMenu(!isOpen);
                });

                document.addEventListener("click", (e) => {
                    if (isOpen && !b.root.contains(e.target)) toggleMenu(false);
                });

                xml.ready(() => b.root.validateOptions());
                changeState(false);
            },

            group: (g) => {
                g.ui = "d:none; pos:absolute; top:calc(100% + 4px); left:0px; wd:100%; box-sizing:border-box; bdr:8px; zi:100; box-shadow:0 4px 16px rgba(32,33,36,0.16); bg-color:#ffffff; max-ht:240px; overflow-y:auto; overflow-x:hidden; sb-width:thin; sb-color:#dadce0 #f8f9fa; bd:1px solid #dadce0; pd:4px 0px; text-align:left";
                let state = false;

                g.bind("state", () => state, (s) => g.root.show(s));
                g.define("setWidth", (w) => { if (w > 0) g.ui = `wd:${w}px !important`; });
                g.define("show", (s) => { state = Boolean(s); g.root.style.display = state ? "block" : "none"; });

                g.define("pushUpdate", async (data) => {
                    g.inner = "";
                    const entries = Array.isArray(data)
                        ? data.map((item) => [item.key ?? item.value ?? item.id, item.value ?? item.label ?? item.name])
                        : data && typeof data === "object" ? Object.entries(data) : [];

                    if (entries.length > 0) {
                        const parentLang = g.root.parentElement?.getAttribute("lang");
                        for (let i = 0; i < entries.length; i++) {
                            const [k, v] = entries[i], opt = document.createElement("div", { is: "input-select" });
                            opt.setAttribute("is", "input-select");
                            opt.setAttribute("as", "option");
                            opt.setAttribute("value", k);
                            opt.textContent = v;
                            if (parentLang) opt.setAttribute("lang", parentLang);
                            g.root.appendChild(opt);
                        }
                        return true;
                    }

                    const emptyOpt = document.createElement("div", { is: "input-select" });
                    emptyOpt.setAttribute("is", "input-select");
                    emptyOpt.setAttribute("as", "option");
                    emptyOpt.setAttribute("value", "-1");
                    emptyOpt.setAttribute("lock", "true");
                    emptyOpt.textContent = "No option Available";
                    g.root.appendChild(emptyOpt);
                    return false;
                });
            },

            option: (o) => {
                const parentSel = o.root.closest('[is="input-select"][as="select"]');
                const showIcon = parentSel ? parentSel.hasAttribute("icon") && parentSel.getAttribute("icon") !== "false" : false;
                o.ui = "d:flex; ai:center; col-gap:12px; wd:100%; box-sizing:border-box; fs:14.5px; fw:400; color:#202124; lh:1.4; cursor:pointer; pd:9px 14px; txn:background-color 0.1s ease | :hover@bg-color:#f1f3f4";
                o.root.style.justifyContent = "space-between";
                o.root.style.textAlign = "left";

                const renderOpt = () => {
                    const label = (o.root.dataset.label || o.root.textContent || "").trim();
                    o.root.dataset.label = label;
                    o.inner = `<span style="margin-right:auto;text-align:left;line-height:1.4">${label}</span><span data-opt-chk style="display:${showIcon ? "inline-flex" : "none"};align-items:center;justify-content:center;flex-shrink:0;margin-left:12px;width:16px;height:16px;opacity:0;transition:opacity 0.12s ease">${d.checkSvg}</span>`;
                };

                if (o.root.textContent.trim()) renderOpt();
                else xml.ready(renderOpt);
            }
        })
    }));

    d.as[b.get("as") || "select"]?.(b);
});


xml.reg("xml-google", "ins", (b = xml.ref) => {
    const d = (window.XML_GOOGLE ||= Object.freeze({
        client: "ca-pub-1540180465381774",
        slots: Object.freeze({
            default: "8754351660"
        })
    }));

    b.ui = "d:block; wd:100%; ta:center; overflow:hidden";
    b.root.classList.add("adsbygoogle");

    const layout = (b.get("layout") ?? "in-article").trim();
    if (layout && layout !== "none") {
        b.set("data-ad-layout", layout);
    }

    b.set("data-ad-format", (b.get("format") ?? "fluid").trim());
    b.set("data-ad-client", d.client);

    const slotKey = (b.get("slot") ?? "default").trim();
    b.set("data-ad-slot", d.slots[slotKey] ?? slotKey);

    const pushAd = () => {
        if (b.root.dataset.adsbygoogleStatus) return;
        if (b.root.offsetWidth === 0) {
            requestAnimationFrame(pushAd);
            return;
        }
        try {
            (window.adsbygoogle = window.adsbygoogle || []).push({});
        } catch { }
    };

    pushAd();
});


xml.reg("xml-label", "label", (b = xml.ref) => {
    const d = (window.XML_LABEL ||= Object.freeze({
        as: Object.freeze({
            default: (b, sc) => {
                b.ui = `d:block; wd:fit-content; mg:0px 0px 6px 0px; ff:english; color:#202124; lh:1.4; ls:0.005em; user-select:none; ${sc}`;
            },
            inline: (b, sc) => {
                b.ui = `d:inline-flex; ai:center; col-gap:8px; mg:0px; ff:english; color:#202124; lh:1.4; cursor:pointer; user-select:none; ${sc}`;
            },
            helper: (b) => {
                b.ui = "d:block; mg:4px 0px 0px 0px; ff:english; fs:12.5px; fw:400; color:#5f6368; lh:1.4";
            },
            overline: (b) => {
                b.ui = "d:block; mg:0px 0px 6px 0px; ff:english; fs:11.5px; fw:500; ls:0.05em; text-transform:uppercase; color:#5f6368; lh:1.4; user-select:none";
            }
        }),
        scale: Object.freeze({
            xl: "fs:16.5px; fw:500",
            lg: "fs:15.5px; fw:500",
            hd: "fs:15px; fw:500",
            up: "fs:14.5px; fw:500",
            xx: "fs:14px; fw:500",
            md: "fs:13.75px; fw:500",
            sm: "fs:13.5px; fw:500",
            xs: "fs:13px; fw:500",
            vs: "fs:12.5px; fw:500",
            us: "fs:12px; fw:500"
        })
    }));

    const sc = d.scale[b.get("scale") ?? "xx"] ?? d.scale.xx;
    const role = b.get("as") || "default";
    (d.as[role] ?? d.as.default)(b, sc);

    if (b.has("disabled")) {
        b.ui = "color:#80868b; cursor:not-allowed";
    }

    const setError = (hasErr) => {
        b.ui = hasErr ? "color:#d93025" : role === "helper" ? "color:#5f6368" : "color:#202124";
    };

    if (b.has("error")) setError(true);
    b.define("error", (flag = true) => setError(Boolean(flag)));
    b.define("pushUpdate", (txt) => { if (txt != null) b.text = String(txt); });

    if (b.has("required")) {
        b.ui = '::after@content:" *"; color:#d93025; fw:500';
    }
});


xml.reg("xml-list", "ul", (b = xml.ref) => {
    const d = (window.XML_LIST ||= Object.freeze({
        markers: Object.freeze({
            bullet: 'content:"\\2022\\A0\\A0"; color:#5f6368; fs:18px; fw:600',
            round: 'content:"\\25E6\\A0\\A0"; color:#5f6368; fs:17px; fw:600',
            rect: 'content:"\\25AA\\A0\\A0"; color:#1a73e8; fs:14px',
            arrow: 'content:"\\203A\\A0\\A0"; color:#1a73e8; fs:18px; fw:600',
            pointer: 'content:"\\261E\\A0\\A0"; color:#1a73e8; fs:16px',
            check: 'content:"\\2713\\A0\\A0"; color:#188038; fs:15px; fw:600',
            dash: 'content:"\\2013\\A0\\A0"; color:#5f6368; fs:15px',
            none: 'content:""'
        }),
        as: Object.freeze({
            default: (b) => {
                b.ui = "d:block; list-style:none; mg:0px 0px 16px 0px; pd:0px; pi-start:20px; ff:english; color:#202124; fs:15px; lh:1.7; ls:0.005em";
                b.md = "pi-start:28px";
            },
            compact: (b) => {
                b.ui = "d:block; list-style:none; mg:0px 0px 12px 0px; pd:0px; pi-start:20px; ff:english; color:#202124; fs:14px; lh:1.55";
                b.md = "pi-start:24px";
            },
            plain: (b) => {
                b.ui = "d:block; list-style:none; mg:0px; pd:0px; ff:english; color:#202124; fs:15px; lh:1.6";
            },
            card: (b) => {
                b.ui = "d:block; list-style:none; mg:0px; pd:0px; ff:english; bg-color:#ffffff; bd:1px solid #dadce0; bdr:8px; overflow:hidden | > li:not(:last-child)@bb:1px solid #e8eaed";
            }
        })
    }));

    const role = b.get("as") || "default";
    (d.as[role] ?? d.as.default)(b);

    const markerKey = (b.get("marker") || b.get("type") || "").toLowerCase();
    if (markerKey && d.markers[markerKey]) {
        b.ui = `> li::before@${d.markers[markerKey]}`;
    }
});


xml.reg("list-item", "li", (b = xml.ref) => {
    const parent = b.root.parentElement;
    const parentMode = parent?.getAttribute("as") || "default";

    if (parentMode === "card") {
        b.ui = "d:flex; ai:center; col-gap:12px; pd:12px 16px; ff:english; fs:14.5px; color:#202124; lh:1.5; txn:background-color 0.12s ease | :hover@bg-color:#f8f9fa";
        return;
    }

    const markers = window.XML_LIST?.markers || {};
    const mKey = (b.get("marker") || parent?.getAttribute("marker") || (parentMode === "plain" ? "none" : "bullet")).toLowerCase();
    const markerRule = markers[mKey] ?? markers.bullet ?? 'content:"\\2022\\A0\\A0"; color:#5f6368; fs:18px; fw:600';

    b.ui = `d:list-item; pd:2px 0px; ff:english; color:#202124 | ::marker@${markerRule}`;
});


xml.reg("xml-text", "p", (b = xml.ref) => {
    const d = (window.XML_TEXT ||= Object.freeze({
        as: Object.freeze({
            count: (b) => {
                b.ui = "d:inline-flex; js:center; jc:center; ai:center; fs:18px; fw:500; mb:16px; wd:44px; ht:44px; bdr:50%; aspr:1/1; bg-color:#e8f0fe; color:#1a73e8; bd:1px solid #d2e3fc";
                b.md = "wd:48px; ht:48px; fs:20px; mb:20px";
            },
            title: (b) => {
                b.ui = "d:block; fs:22px; color:#202124; fw:400; pd:0px; mg:0px 0px 14px 0px; wd:fit-content; ls:-0.015em; lh:1.35";
                b.md = "fs:26px; mb:16px; lh:1.3";
                b.lg = "fs:28px; mb:18px; lh:1.28";
                b.wd = "fs:32px; mb:20px; lh:1.25";
            },
            subtitle: (b) => {
                b.ui = "d:block; fs:15.5px; color:#5f6368; fw:400; pd:0px; mg:0px 0px 16px 0px; wd:fit-content; lh:1.55";
                b.md = "fs:16.5px";
            },
            lead: (b) => {
                b.ui = "d:block; fs:16.5px; color:#3c4043; fw:400; pd:0px; mg:0px 0px 20px 0px; lh:1.75; ws:0.01em";
                b.md = "fs:17.5px";
            },
            caption: (b) => {
                b.ui = "d:block; fs:12.5px; color:#5f6368; fw:400; pd:0px; mg:4px 0px 12px 0px; lh:1.45";
            },
            quote: (b) => {
                b.ui = "d:block; fs:15.5px; color:#3c4043; fw:400; bg-color:#f8f9fa; bl:3px solid #1a73e8; pd:12px 16px; bdr:0px 8px 8px 0px; mg:0px 0px 16px 0px; lh:1.75";
            }
        }),
        scale: Object.freeze({
            wd: "fs:24px; color:#202124; fw:400; mt:40px; mb:14px; ls:-0.01em; lh:1.35",
            xl: "fs:21px; color:#202124; fw:400; mt:36px; mb:12px; ls:-0.01em; lh:1.4",
            lg: "fs:18.5px; color:#202124; fw:500; mt:30px; mb:10px; lh:1.45",
            hd: "fs:16.5px; color:#202124; fw:500; mt:22px; mb:8px; lh:1.5",
            up: "fs:15.75px; fw:400",
            xx: "fs:15.5px; fw:400",
            md: "fs:15.25px; fw:400",
            sm: "fs:15px; fw:400",
            xs: "fs:14.5px; fw:400",
            vs: "fs:14px; fw:400",
            us: "fs:13px; fw:400",
            index: "wd:fill; fs:13px; fw:480; color:#5f6368; mb:16px"
        })
    }));

    const role = b.get("as");
    if (role && d.as[role]) {
        d.as[role](b);
    } else {
        const rawLh = (b.get("lh") ?? "1.75").trim();
        const sc = d.scale[b.get("scale") ?? "xx"] ?? d.scale.xx;
        b.ui = `d:block; wd:fit-content; mg:0px 0px 16px 0px; pd:0px; fw:400; color:#3c4043; ws:0.015em; lh:${rawLh}; ${sc}`;
    }

    if (b.has("muted")) {
        b.ui = "color:#5f6368";
    }

    if (b.has("align")) {
        const al = b.get("align");
        b.ui = `wd:100%; ta:${al === "end" ? "right" : al === "start" ? "left" : al}`;
    }

    b.define("pushUpdate", (txt) => {
        if (txt != null) b.text = String(txt);
    });
});


xml.reg("xml-span", "span", (b = xml.ref) => {
    const d = (window.XML_SPAN ||= Object.freeze({
        pulseColors: Object.freeze({
            primary: "#1a73e8",
            success: "#188038",
            danger: "#d93025",
            warning: "#f9ab00",
            info: "#1a73e8",
            live: "#d93025"
        }),
        ensurePulseCss() {
            if (document.getElementById("xml-pulse-css")) return;
            const st = document.createElement("style");
            st.id = "xml-pulse-css";
            st.textContent = "@keyframes xmlPulseRing{0%{transform:scale(.95);opacity:.75}70%{transform:scale(2.1);opacity:0}100%{transform:scale(2.1);opacity:0}}@keyframes xmlBtnPulse{0%,100%{box-shadow:0 0 0 0 var(--xml-pulse-c,rgba(26,115,232,.45))}65%{box-shadow:0 0 0 8px rgba(26,115,232,0)}}.xml-pulse-btn{animation:xmlBtnPulse 1.9s infinite cubic-bezier(.4,0,.2,1)}";
            document.head.appendChild(st);
        },
        as: Object.freeze({
            default: (b) => {
                b.ui = "d:contents";
            },
            badge: (b) => {
                b.ui = "d:inline-flex; ai:center; jc:center; col-gap:6px; pd:2px 8px; bdr:4px; fs:12px; fw:500; lh:1.4; bg-color:#e8f0fe; color:#1967d2";
            },
            pill: (b) => {
                b.ui = "d:inline-flex; ai:center; jc:center; col-gap:6px; pd:3px 10px; bdr:9999px; fs:12px; fw:500; lh:1.4; bg-color:#f1f3f4; color:#3c4043";
            },
            dot: (b) => {
                const c = d.pulseColors[b.get("theme") || "live"] || b.get("color") || "#d93025";
                b.ui = `pos:relative; d:inline-block; wd:8px; ht:8px; bdr:50%; bg-color:${c}; flex-shrink:0`;
            },
            code: (b) => {
                b.ui = "d:inline-block; pd:1px 6px; bdr:4px; ff:code; fs:13px; fw:500; bg-color:#f1f3f4; color:#202124; bd:1px solid #dadce0";
            },
            muted: (b) => {
                b.ui = "fs:13px; fw:400; color:#5f6368";
            },
            link: (b) => {
                b.ui = "color:#1a73e8; fw:500; cursor:pointer | :hover@td:underline";
            },
            star: (b) => {
                const rating = Math.min(5, Math.max(0, parseFloat(b.get("rating") ?? "4.8") || 0));
                const rate = (rating * 20).toFixed(1) + "%";
                b.ui = `d:inline-block; ls:1px; background: linear-gradient(90deg, #f9ab00 ${rate}, #dadce0 ${rate}); background-clip:text !important; -webkit-background-clip:text !important; -webkit-text-fill-color: transparent !important; color: transparent`;
                b.text = "★★★★★";
            },
            timer: (b) => {
                b.ui = "font-variant-numeric:tabular-nums";
                const updateText = (t) => {
                    const safe = Math.max(0, t);
                    const hours = Math.floor(safe / 3600000);
                    const minutes = Math.floor((safe % 3600000) / 60000);
                    const seconds = Math.floor((safe % 60000) / 1000);
                    b.text =
                        String(hours).padStart(2, "0") + ":" +
                        String(minutes).padStart(2, "0") + ":" +
                        String(seconds).padStart(2, "0");
                };

                b.define("pushUpdate", (ms) => {
                    if (typeof ms === "number") updateText(ms);
                    else if (ms != null) b.text = String(ms);
                });

                const refAttr = b.get("reftime");
                const secAttr = b.get("seconds");
                const endTime = refAttr ? new Date(refAttr).getTime() : secAttr ? Date.now() + (parseInt(secAttr, 10) || 0) * 1000 : 0;

                if (endTime > 0) {
                    const tick = () => {
                        const remaining = endTime - Date.now();
                        if (remaining <= 0) {
                            updateText(0);
                            clearInterval(refInterval);
                            if (b.has("action")) eval(b.get("action"));
                            return;
                        }
                        updateText(remaining);
                    };
                    updateText(endTime - Date.now());
                    const refInterval = setInterval(tick, 1000);
                }
            }
        }),
        scale: Object.freeze({
            xl: "fs:18px; color:#202124; fw:500",
            lg: "fs:16.5px; color:#202124; fw:500",
            hd: "fs:16px; fw:500; color:#202124",
            up: "fs:15.75px; fw:400",
            xx: "fs:15.5px; fw:400",
            md: "fs:15.25px; fw:400",
            sm: "fs:15px; fw:400",
            xs: "fs:14.5px; fw:400",
            vs: "fs:14px; fw:400",
            us: "fs:13px; fw:400"
        })
    }));

    const role = b.get("as") || "default";
    if (d.as[role]) {
        d.as[role](b);
    } else if (b.has("scale")) {
        const sc = d.scale[b.get("scale")] ?? "fw:500; color:#202124; mr:8px";
        b.ui = `ws:0.015em; ${sc}`;
    } else {
        d.as.default(b);
    }

    if (b.has("pulse")) {
        d.ensurePulseCss();
        const c = d.pulseColors[b.get("theme") || (role === "dot" ? "live" : "primary")] || "#1a73e8";
        if (role === "dot") {
            if (!b.query("[data-pulse-ring]")) {
                b.adjacent("afterbegin", `<span data-pulse-ring aria-hidden="true" style="position:absolute;inset:0;border-radius:50%;background:${c};animation:xmlPulseRing 1.6s infinite ease-out"></span>`);
            }
        } else {
            b.root.style.setProperty("--xml-pulse-c", c + "66");
            b.root.classList.add("xml-pulse-btn");
        }
    }

    if (role !== "timer") {
        b.define("pushUpdate", (txt) => {
            if (txt != null) b.text = String(txt);
        });
    }
});




if (window.api?.table) {
    // 1. Wrapper Card (Default: AdSense 8px bordered card | as="flat" for borderless)
    xml.reg("table-box", "div", (b = xml.ref) => {
        b.ui = "wd:100%; overflow-x:auto; bg-color:#ffffff; bd:1px solid #dadce0; bdr:8px; sb-width:thin; sb-color:#dadce0 transparent | [as='flat']@bd:none; bdr:0px";
    });

    // 2. Main Table (Default: Google/AdSense Standard | as="compact" | as="striped" | as="bordered")
    xml.reg("xml-table", "table", (b = xml.ref) => {
        b.ui = "wd:100%; bd-collapse:collapse; bg-color:#ffffff; ff:english; fs:13px; lh:1.4; color:#202124; ta:left; font-variant-numeric:tabular-nums | [as='compact']@fs:12px | [as='bordered']@bd:1px solid #dadce0";
        b.md = "fs:14px | [as='compact']@fs:12px";
    });

    // 3. Table Head (Default: #f8f9fa sticky | as="white" for clean white AdSense minimal header)
    xml.reg("table-head", "thead", (b = xml.ref) => {
        b.ui = "bg-color:#f8f9fa; pos:sticky; top:0px; zi:5; bb:1px solid #dadce0 | [as='white']@bg-color:#ffffff";
    });

    // 4. Table Body & Footer (Default: normal | as="foot" for AdSense summary/total bar)
    xml.reg("table-body", "tbody", (b = xml.ref) => {
        b.ui = "bg-color:#ffffff | [as='foot']@bg-color:#f8f9fa; bt:1px solid #dadce0; fw:500";
    });

    // 5. Table Row (Default: 48px AdSense | as="compact" 36px | as="striped" | as="selected" | as="total")
    xml.reg("table-row", "tr", (b = xml.ref) => {
        b.ui = "h:48px; bb:1px solid #e8eaed; txn:background-color 0.15s ease | :last-child@bb:none | :hover@bg-color:#f1f3f4 | [as='compact']@h:36px | [as='striped']:nth-child(even)@bg-color:#f8f9fa | [as='striped']:hover@bg-color:#e8f0fe | [as='selected']@bg-color:#e8f0fe; bb:1px solid #d2e3fc; color:#1967d2 | [as='total']@h:44px; bg-color:#f8f9fa; bt:1px solid #dadce0; fw:500";
    });

    // 6. Table Header Cell (Default: left-aligned | as="num" right-aligned | as="compact" | as="sort" clickable)
    xml.reg("table-column", "th", (b = xml.ref) => {
        b.ui = "pd:12px 16px; fs:12px; fw:500; ls:0.01em; color:#5f6368; bb:1px solid #dadce0; white-space:nowrap; user-select:none; va:middle | [as='num']@ta:right | [as='compact']@pd:8px 12px | [as='sort']@cursor:pointer | [as='sort']:hover@color:#202124; bg-color:#f1f3f4";
        b.md = "pd:12px 16px; fs:13px | [as='compact']@pd:8px 12px; fs:12px";

        if (b.get("as") === "sort") {
            b.click(() => {
                const th = b.root;
                const tr = th.parentElement;
                const table = tr?.closest("table");
                const tbody = table?.querySelector("tbody:not([as='foot'])");
                if (!tr || !tbody) return;

                const colIdx = Array.prototype.indexOf.call(tr.children, th);
                const asc = th.dataset.sortDir !== "asc";
                for (const sib of tr.children) delete sib.dataset.sortDir;
                th.dataset.sortDir = asc ? "asc" : "desc";

                const rows = Array.from(tbody.children).filter((r) => r.getAttribute("as") !== "total");
                rows.sort((rA, rB) => {
                    const a = (rA.children[colIdx]?.textContent || "").trim();
                    const c = (rB.children[colIdx]?.textContent || "").trim();
                    const nA = parseFloat(a.replace(/[^0-9.-]+/g, ""));
                    const nB = parseFloat(c.replace(/[^0-9.-]+/g, ""));
                    const cmp = !isNaN(nA) && !isNaN(nB)
                        ? nA - nB
                        : a.localeCompare(c, undefined, { numeric: true, sensitivity: "base" });
                    return asc ? cmp : -cmp;
                });
                rows.forEach((r) => tbody.appendChild(r));
            });
        }
    });

    // 7. Table Data Cell (Default: regular | as="num" right-aligned | as="compact" | as="muted" | as="bold" | as="link")
    xml.reg("table-data", "td", (b = xml.ref) => {
        b.ui = "pd:12px 16px; fs:13px; fw:400; color:#202124; va:middle; white-space:nowrap | [as='num']@ta:right; font-variant-numeric:tabular-nums | [as='compact']@pd:6px 12px; fs:12px | [as='muted']@color:#5f6368 | [as='bold']@fw:500 | [as='link']@color:#1a73e8; fw:500; cursor:pointer | [as='link']:hover@td:underline";
        b.md = "pd:12px 16px; fs:14px | [as='compact']@pd:6px 12px; fs:12px";
    });
}


if (window.api?.charts) {
    xml.reg("xml-chart", "div", (b = xml.ref) => {
        const d = (window.XML_CHART ||= Object.freeze({
            palette: Object.freeze(["#1a73e8", "#188038", "#f9ab00", "#d93025", "#8430ce", "#007b83", "#e37400", "#174ea6"]),
            axisStyle: Object.freeze({ color: "#5f6368", fontSize: 11.5 }),
            titleStyle: Object.freeze({ color: "#3c4043", fontSize: 12, italic: false }),
            gridStyle: Object.freeze({ color: "#f1f3f4" }),
            minorGridStyle: Object.freeze({ color: "transparent" }),
            zoomBarHtml: [
                '<div data-zoom-bar style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;flex-shrink:0;width:100%;min-width:0">',
                '<div style="display:inline-flex;align-items:center;gap:3px;background:#f1f3f4;padding:3px;border-radius:9999px">',
                '<button type="button" data-z-days="7" style="padding:3px 10px;border-radius:9999px;border:none;background:transparent;color:#5f6368;font-size:12px;font-weight:500;cursor:pointer">7D</button>',
                '<button type="button" data-z-days="28" style="padding:3px 10px;border-radius:9999px;border:none;background:transparent;color:#5f6368;font-size:12px;font-weight:500;cursor:pointer">28D</button>',
                '<button type="button" data-z-days="90" style="padding:3px 10px;border-radius:9999px;border:none;background:transparent;color:#5f6368;font-size:12px;font-weight:500;cursor:pointer">90D</button>',
                '<button type="button" data-z-days="0" style="padding:3px 10px;border-radius:9999px;border:none;background:#ffffff;color:#1a73e8;font-size:12px;font-weight:500;cursor:pointer;box-shadow:0 1px 2px rgba(60,64,67,0.2)">All</button>',
                '</div>',
                '<button type="button" data-z-reset style="display:none;align-items:center;gap:4px;padding:4px 10px;border-radius:9999px;border:1px solid #dadce0;background:#ffffff;color:#1a73e8;font-size:12px;font-weight:500;cursor:pointer">Reset zoom</button>',
                '</div>'
            ].join(""),
            ensureLoaded() {
                if (google.visualization?.LineChart) return Promise.resolve();
                return (d._bootPromise ||= new Promise((resolve) => {
                    google.charts.load("current", { packages: ["corechart"] });
                    google.charts.setOnLoadCallback(resolve);
                }));
            },
            baseOptions(b, hasZoom) {
                const legendPos = b.get("legend") || "none";
                const hasV = Boolean(b.get("vaxis")), hasH = Boolean(b.get("haxis"));
                const opts = {
                    fontName: b.root.closest?.("[lang='hi']") ? "hindi" : "english",
                    legend: { position: legendPos, textStyle: { color: "#5f6368", fontSize: 12 } },
                    animation: "none",
                    chartArea: {
                        left: hasV ? 52 : 38,
                        right: 16,
                        top: legendPos === "top" ? 32 : 14,
                        bottom: hasH ? 44 : legendPos === "bottom" ? 36 : 26
                    },
                    colors: d.palette,
                    backgroundColor: "transparent",
                    tooltip: { trigger: "focus", textStyle: { fontSize: 12.5, color: "#202124" } },
                    focusTarget: "category",
                    crosshair: { trigger: "focus", orientation: "vertical", color: "#dadce0", opacity: 0.8 }
                };
                if (hasZoom) {
                    opts.explorer = {
                        actions: ["dragToZoom", "rightClickToReset", "dragToPan"],
                        axis: "horizontal",
                        keepInBounds: true,
                        maxZoomIn: 0.05,
                        maxZoomOut: 1
                    };
                }
                return opts;
            },
            applyAxis(opts, b) {
                opts.vAxis = { title: b.get("vaxis") ?? "", textStyle: d.axisStyle, titleTextStyle: d.titleStyle, gridlines: d.gridStyle, minorGridlines: d.minorGridStyle, baselineColor: "#dadce0", viewWindow: { min: 0 } };
                opts.hAxis = { title: b.get("haxis") ?? "", textStyle: d.axisStyle, titleTextStyle: d.titleStyle, gridlines: d.minorGridStyle, baselineColor: "#dadce0", showTextEvery: "auto" };
            },
            as: Object.freeze({
                line: (opts, b) => { opts.lineWidth = 2.5; opts.pointSize = 4; d.applyAxis(opts, b); },
                bar: (opts, b) => { opts.bar = { groupWidth: b.get("bar-width") ?? "60%" }; d.applyAxis(opts, b); },
                area: (opts, b) => { opts.areaOpacity = 0.12; opts.lineWidth = 2.5; opts.pointSize = 3; d.applyAxis(opts, b); },
                pie: (opts, b) => { opts.is3D = b.has("is3D"); opts.pieSliceText = "percentage"; opts.pieSliceBorderColor = "#ffffff"; opts.chartArea = { left: 12, right: 12, top: 14, bottom: 28 }; },
                donut: (opts, b) => { opts.pieHole = 0.52; opts.pieSliceText = "percentage"; opts.pieSliceBorderColor = "#ffffff"; opts.chartArea = { left: 12, right: 12, top: 14, bottom: 28 }; }
            }),
            createInstance(type, canvas, b) {
                const gv = google.visualization;
                switch (type) {
                    case "pie": case "donut": return new gv.PieChart(canvas);
                    case "bar": return b?.has("horizontal") ? new gv.BarChart(canvas) : new gv.ColumnChart(canvas);
                    case "area": return new gv.AreaChart(canvas);
                    default: return new gv.LineChart(canvas);
                }
            }
        }));

        const isBorderless = b.has("borderless") || b.get("border") === "false";
        b.ui = `d:flex; flex-direction:column; box-sizing:border-box; min-wd:0px; max-wd:100%; wd:100%; bg-color:#ffffff; ${isBorderless ? "pd:4px 0px" : "bd:1px solid #dadce0; bdr:8px; pd:16px"}; ht:inherit; overflow:hidden`;

        const type = (b.get("type") ?? "line").toLowerCase();
        const limit = parseInt(b.get("limit") ?? "0", 10);
        const hasZoom = b.has("zoom") && type !== "pie" && type !== "donut";
        const options = d.baseOptions(b, hasZoom);
        d.as[type]?.(options, b);

        let chart, table, viewStart = 0, viewEnd = 0, timerId = null;
        b.bind("table", () => table, (t) => { table = t; });
        b.bind("chart", () => chart, (c) => { chart = c; });

        let resetBtn = null;
        const setWindowRange = (start, end) => {
            if (!table) return;
            const total = table.getNumberOfRows();
            if (total === 0) return;
            viewStart = Math.max(0, Math.min(start, total - 1));
            viewEnd = Math.max(viewStart + 1, Math.min(end, total));
            if (resetBtn) resetBtn.style.display = (viewStart > 0 || viewEnd < total) ? "inline-flex" : "none";
            b.root.visualize();
        };

        if (hasZoom) {
            b.adjacent("afterbegin", d.zoomBarHtml);
            const zoomBar = b.root.firstElementChild;
            resetBtn = zoomBar.querySelector("[data-z-reset]");
            const chips = [...zoomBar.querySelectorAll("[data-z-days]")];

            const setActiveChip = (activeBtn) => {
                for (let i = 0; i < chips.length; i++) {
                    const c = chips[i], active = c === activeBtn;
                    c.style.background = active ? "#ffffff" : "transparent";
                    c.style.color = active ? "#1a73e8" : "#5f6368";
                    c.style.boxShadow = active ? "0 1px 2px rgba(60,64,67,0.2)" : "none";
                }
            };

            for (let i = 0; i < chips.length; i++) {
                const btn = chips[i];
                btn.addEventListener("click", () => {
                    if (!table) return;
                    const total = table.getNumberOfRows(), days = parseInt(btn.dataset.zDays, 10);
                    setActiveChip(btn);
                    setWindowRange(days === 0 || days >= total ? 0 : total - days, total);
                });
            }

            resetBtn.addEventListener("click", () => {
                if (!table) return;
                setActiveChip(chips[chips.length - 1]);
                setWindowRange(0, table.getNumberOfRows());
            });
        }
        b.define("defaultTable", () => {
            const tbl = google.visualization.arrayToDataTable([]);
            const cols = (b.get("columns") ?? "").split(";");
            for (let i = 0; i < cols.length; i++) {
                const item = cols[i];
                if (item.includes(":")) {
                    const [colType, colLabel] = item.split(":");
                    tbl.addColumn(colType.trim(), colLabel.trim());
                }
            }
            return tbl;
        });

        b.define("addEmptyRow", (t) => {
            const cols = (b.get("columns") ?? "").split(";").filter((c) => c.includes(":"));
            if (cols.length > 0) {
                const row = [" "];
                for (let j = 1; j < cols.length; j++) row.push(0);
                t.addRow(row);
            }
        });

        b.define("getChart", () => d.createInstance(type, b.root.canvas, b));

        const syncRows = (data) => {
            if (!table || limit === 0) table = b.root.defaultTable();
            if (limit > 0) {
                const rowCount = table.getNumberOfRows();
                for (let i = 0; i < limit - rowCount; i++) b.root.addEmptyRow(table);
            }
            if (xml.null(data) || data.length === 0) {
                b.root.addEmptyRow(table);
            } else {
                for (let i = 0; i < data.length; i++) {
                    const x = data[i], row = [x.key];
                    if (Array.isArray(x.value)) {
                        for (let j = 0; j < x.value.length; j++) row.push(x.value[j]);
                    } else if (x.value && typeof x.value === "object") {
                        Object.values(x.value).forEach((v) => row.push(v));
                    } else {
                        row.push(x.value);
                    }
                    table.addRow(row);
                }
            }
            viewStart = 0;
            viewEnd = table.getNumberOfRows();
            if (resetBtn) resetBtn.style.display = "none";
            b.root.visualize();
        };

        b.define("update", () => {
            if (!b.has("action")) return;
            xml.post(b.get("call"), (q) => q.append("action", b.get("name") ?? "chart")).then((r) => {
                if (r !== undefined && typeof r.response?.data === "object") syncRows(r.response.data);
            });
        });

        b.define("pushUpdate", (data) => {
            if (data && typeof data === "object") syncRows(data);
        });

        b.define("visualize", () => {
            if (chart === undefined || table === undefined) return;
            const rowCount = table.getNumberOfRows();
            if (limit !== 0 && rowCount > limit) {
                table.removeRows(0, rowCount - limit);
                viewStart = 0;
                viewEnd = table.getNumberOfRows();
            }

            const total = table.getNumberOfRows();
            let drawSource = table;
            if (hasZoom && total > 1 && (viewStart > 0 || viewEnd < total)) {
                const view = new google.visualization.DataView(table);
                const rows = [];
                for (let r = viewStart; r < Math.min(viewEnd, total); r++) rows.push(r);
                view.setRows(rows);
                drawSource = view;
            }

            const w = Math.floor(b.root.canvas.getBoundingClientRect().width || b.root.canvas.clientWidth);
            const h = Math.floor(b.root.canvas.getBoundingClientRect().height || b.root.canvas.clientHeight);
            if (w <= 0 || h <= 0) return;

            options.width = w;
            options.height = h;
            chart.draw(drawSource, options);
        });

        b.define("render", (data) => {
            if (typeof google === "undefined") return;
            d.ensureLoaded().then(() => {
                chart = b.root.getChart();
                table = b.root.defaultTable();
                b.resize(() => b.root.visualize());
                data ? b.root.pushUpdate(data) : b.root.update();
                if (b.has("interval")) {
                    if (timerId) clearInterval(timerId);
                    const sleep = Math.max(2, parseInt(b.get("interval") ?? "15", 10));
                    timerId = setInterval(() => { if (!document.hidden) b.root.update(); }, sleep * 1000);
                }
            });
        });

        b.append("div", (i = xml.ref) => {
            i.ui = "d:flex; ai:center; jc:center; wd:100%; min-wd:0px; flex-grow:1; overflow:hidden" + (hasZoom ? "; cursor:grab" : "");
            b.bind("canvas", () => i.root);

            if (hasZoom) {
                i.root.addEventListener("wheel", (ev) => {
                    if (!table) return;
                    const total = table.getNumberOfRows();
                    if (total <= 3) return;
                    ev.preventDefault();

                    const curLen = (viewEnd || total) - viewStart;
                    const step = Math.max(1, Math.round(curLen * 0.2));
                    if (ev.deltaY < 0) {
                        if (curLen <= 3) return;
                        setWindowRange(viewStart + Math.floor(step / 2), (viewEnd || total) - Math.ceil(step / 2));
                    } else {
                        setWindowRange(viewStart - Math.floor(step / 2), (viewEnd || total) + Math.ceil(step / 2));
                    }
                }, { passive: false });
            }
        });

        xml.ready(() => b.root.render(window[b.get("name")]));
    });
}
