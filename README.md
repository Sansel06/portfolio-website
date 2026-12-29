# Portfolio website

The code behind my engineering portfolio, [sansel06.com](https://sansel06.com). The site runs on WordPress with the Atelier theme and the Kubio page builder. This repo holds the custom code added on top of them.

## Features

- **Six color themes** that recolor the whole site, including the logos, the browser tab icon and the banner
- **Six animated banner patterns:** Waves, Contours, Currents, Fluted glass, Ripple dots and Layers. They are drawn with WebGL shaders, with a simpler canvas version for devices without WebGL
- **Light and dark mode** that matches the visitor's device until they choose one
- **Settings menu** for the theme, pattern, text size and animations
- **Simple mode** that turns the animations off, plus support for the reduced motion setting
- **A couple of hidden extras**

## Files

| Path | What it does |
|---|---|
| `s24-site-code/s24-site-code.php` | WordPress plugin that loads the files below |
| `s24-site-code/core.css`, `core.js` | Styles and scripts used on every page |
| `s24-site-code/inner.css`, `inner.js` | Extras for every page except Home and the 404 page |
| `templates/` | Header templates for the Home page, the other pages and the 404 page |

## Performance

- Animations are limited to about 60 frames per second and pause when the banner is off screen
- WebGL patterns lower their resolution if a device can't keep up
- Shared code sits in its own files, so browsers download it once

## Fonts

Headings use Syne, and body text uses Plus Jakarta Sans. Both are licensed under the SIL Open Font License.
