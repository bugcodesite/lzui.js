const jquery = require("jquery");
const $ = jquery;
(function (global, factory) {
    // Cache supported HTML tags for fast lookup
    const TAG_NAMES = new Set([
            "a", "abbr", "address", "article", "aside", "b", "bdi", "bdo", "blockquote",
            "body", "button", "canvas", "caption", "cite", "code", "col", "colgroup",
            "data", "datalist", "dd", "del", "details", "dfn", "dialog", "div", "dl",
            "dt", "em", "embed", "fieldset", "figcaption", "figure", "footer", "form",
            "h1", "h2", "h3", "h4", "h5", "h6", "header", "hr", "i", "iframe", "img",
            "input", "ins", "kbd", "label", "legend", "li", "main", "map", "mark",
            "meter", "nav", "noscript", "object", "ol", "optgroup", "option", "output",
            "p", "param", "picture", "pre", "progress", "q", "rp", "rt", "ruby", "s",
            "samp", "script", "section", "select", "small", "source", "span", "strong",
            "sub", "summary", "sup", "table", "tbody", "td", "template", "textarea",
            "tfoot", "th", "thead", "time", "u", "ul", "var", "video", "wbr"
        ]).has(a.toLowerCase())) {
            return newfn_comp.apply(this, arguments);
        }
        const $el = $("<" + a + "/>"), defaultEvent = "click", args = Array.from(arguments);

        // apply a single argument to a jQuery element (string/class/id/attribute, object, function, array)
        const applyToElem = function (elem, arg) {
            if (typeof arg === "string") {
                // string starting with # => id, . => class, ! => attribute key=value, otherwise text
                if (arg.charAt(0) === "#") elem.attr("id", arg.slice(1));
                else if (arg.charAt(0) === ".") elem.addClass(arg.slice(1));
                else if (arg.charAt(0) === "!") {
                    const [k, v] = arg.slice(1).split("=");
                    if (k) elem.attr(k, v);
                } else {
                    elem.text(arg);
                }
            } else if (arg instanceof $) {
                elem.append(arg);
            } else if (Array.isArray(arg)) {
                // If an Array is provided, build children from it
                elem.append(newfn.apply(this, arg));
            } else if (typeof arg === "object" && arg !== null) {
                // process each property on the object
                $.each(arg, function (k, v) {
                    const keyLower = k.toLowerCase();
                    if (keyLower === 'text') elem.text(v);
                    else if (keyLower === 'css') elem.css(v);
                    else if (keyLower === 'class') elem.addClass(v);
                    else if (keyLower === '-class') elem.removeClass(v);
                    else if (typeof v === 'string') elem.attr(k, v);
                    else if (typeof v === 'function') elem.on(k.toLowerCase().startsWith('on') ? k.slice(2) : k, v);
                    else if (Array.isArray(v)) elem.append(newfn.apply(this, v));
                    // else ignore unsupported types
                });
            } else if (typeof arg === "function") {
                // If a function is provided, bind it to an event. If function's name ends with _onEvent, use that event
                const match = (arg.name || '').match(/_on(\w+)$/);
                elem.on(match ? match[1].toLowerCase() : defaultEvent, arg);
            }
        };

        for (let i = 1; i < args.length; i++) {
            applyToElem($el, args[i]);
        }
        return $el;
    };
    const newfn_comp = function (a) {
        const comp = $.$[a];
        if (!comp) {
            console.error("invalid component ", a);
            return;
        }
        return comp.apply(this, arguments);
    };
            if (typeof f == "string") {
                if (f.charAt(0) == "#") e.attr("id", f.slice(1));
                else if (f.charAt(0) == ".") e.addClass(f.slice(1));
                else if (f.charAt(0) == "!") {
                    var g = f.slice(1).split('=');
                    e.attr(g[0], g[1]);
                } else e.text(f);
            }else if(f instanceof $){
                b.append(f);
            }else if (typeof f == "object") {
                if (f instanceof Array) {
                    b.append(newfn.apply(this, f));
                }else{
                    $.each(f,function(k,v){
                        let lk=k.toLocaleLowerCase();
                        if ('text'==lk) e.text(v);
                        else if('css'==lk) e.css(v);
                        else if('class'==lk) e.addClass(v);
                        else if('-class'==lk) e.removeClass(v);
                        else if(typeof v == "string") e.attr(k,v);
                        else if(typeof v == "function") e.on(k.toLocaleLowerCase().startsWith('on')?k.slice(2):k,v);
                        else if(v instanceof Array) e.append(newfn.apply(this, v));
                        else {}
                    });
                }
            } else if (typeof f == "function") {
                var l = f.name.match(/_on(\w+)$/);
                b.on(l ? l[1].toLowerCase() : c, f);
            }
        }
        for (let i= 1; i < d.length; i++) {
            fn1(b,d[i]);
        }
        return b;
    };
    $.prototype.$ = newfn;
    $.$ = newfn;
    $.$['boldtext'] = function (a, t) {
        arguments[0] = 'b';
        return $.$.apply(this, arguments);
    };
    window.$ = $;
})();