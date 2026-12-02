# Third-party notices

Original pg-lockcheck source: Apache-2.0, see LICENSE.

The generated JS/Wasm artifacts contain code compiled from the MoonBit core library. Its bundled license is Apache-2.0; the upstream LICENSE and full NOTICE are preserved in `vendor/licenses/`. The offline HTML embeds those notices and exposes them in the footer license dialog. The MoonBit compiler itself is a development tool and is not included in the deliverable artifacts.

Playwright (Apache-2.0) and Prettier (MIT) are development-only dependencies. They are not shipped in the workbench or CLI runtime. PostgreSQL documentation and Squawk documentation informed behavior and comparisons; no PostgreSQL or Squawk parser binary/source is embedded. No fonts, images, scripts or tracking resources are fetched at runtime.
