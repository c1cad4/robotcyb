[**◈ C1CAD4**](https://github.com/c1cad4)　/　`INTERFACE`　/　`WEB`

# RobotCYB

**The public web interface for RobotCYB.**

Start at [index.html](index.html). [Public configuration](public-config.js) selects the API origin and [the transport adapter](public-transport.js) handles requests. Authentication and model inference require a separate backend.

`python3 -m http.server 8000 --bind 127.0.0.1` → [local preview](http://127.0.0.1:8000/)

**Check** · `node --test tests/*.test.cjs`. Use test data for the preview and keep credentials out of public configuration.

---

[Login](login/) · [Privacy](privacy/) · [Tests](tests/) · [License](LICENSE)
