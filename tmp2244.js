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
