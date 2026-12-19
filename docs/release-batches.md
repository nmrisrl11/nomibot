# Collection release ledger

All 15 collection batches and playground integration are complete for **NomiBot v1.0.0** (MIT License). Explore the full 1,177-companion catalog in the [live playground](https://try-nomibot.vercel.app/#companions) and [interactive documentation portal](https://try-nomibot.vercel.app/docs), or see [CHANGELOG.md](../CHANGELOG.md) for release notes.

Batch 01 added 100 Developer Universe characters to the original 217 in [NomiBot 0.7.0](https://github.com/nmrisrl11/nomibot/releases/tag/v0.7.0), refined in `0.7.1`, and carried forward under the MIT License in **NomiBot 1.0.0** (317 base IDs). Batch 02 introduced [expansion tooling](characters.md#building-an-expansion). Drizzle and Squall remain internal test fixtures.

## Published expansions

All 13 packages below are MIT-licensed and published on npm at `1.0.0` (originally introduced at `0.1.0`) with `peerDependencies.nomibot: "^0.6.0 || ^0.7.0 || ^1.0.0"`. Their 43 collections add 860 optional companions. The running total assumes base `nomibot@1.0.0` with the listed packages loaded together.

| Batch | Package                                      | Collections                                    | Catalog total |
| ----- | -------------------------------------------- | ---------------------------------------------- | ------------- |
| 03    | [@nomibot/discovery](discovery.md)           | Dinosaurs, Science, Weather, Celestial         | 397           |
| 04    | [@nomibot/legends](legends.md)               | Mythology, Haunted                             | 437           |
| 05    | [@nomibot/skills](skills.md)                 | Sports, Professions                            | 477           |
| 06    | [@nomibot/infrastructure](infrastructure.md) | Databases, Observability                       | 517           |
| 07    | [@nomibot/wildlife](wildlife.md)             | Mammals, Birds, Insects, Reptiles              | 597           |
| 08    | [@nomibot/ancient](ancient.md)               | Civilizations, Archaeology, Wonders            | 657           |
| 09    | [@nomibot/arts](arts.md)                     | Instruments, Performance, Photography          | 717           |
| 10    | [@nomibot/culinary](culinary.md)             | Cuisine, Desserts, Fruits, Vegetables          | 797           |
| 11    | [@nomibot/engineering](engineering.md)       | Robotics, Machinery, Construction, Energy      | 877           |
| 12    | [@nomibot/digital](digital.md)               | Systems, Browsers, Communication, Productivity | 957           |
| 13    | [@nomibot/earth](earth.md)                   | Minerals, Formations, Volcanoes, Fossils       | 1037          |
| 14    | [@nomibot/celebration](celebration.md)       | Festivals, Holidays, Traditions                | 1097          |
| 15    | [@nomibot/adventure](adventure.md)           | Camping, Exploration, Survival, Extreme        | 1177          |

See the [installation guide](npm.md#optional-expansions) and the [playground guide](../playground/README.md) for the live 1,177-companion studio and `/docs` portal.

## Batch scope

Each expansion has independently loadable collections of 20 original designs. See the [character standards](characters.md) for future additions.

| Batch | Collections                                    | Scope                                                                                               |
| ----- | ---------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| 01    | Developer Universe                             | Released with Languages, Frameworks, AI Agents, Cloud and DevTools                                  |
| 02    | Expansion architecture                         | Independent packages, named imports, optional collection scripts and compatibility checks           |
| 03    | Dinosaurs, Science, Weather, Celestial         | Natural history, experiments, atmospheric events and constellations                                 |
| 04    | Mythology, Haunted                             | Traditional mythological subjects and original ghost stories                                        |
| 05    | Sports, Professions                            | Athletic techniques and skilled work                                                                |
| 06    | Databases, Observability                       | Data engines and monitoring systems                                                                 |
| 07    | Mammals, Birds, Insects, Reptiles              | Living species with distinct anatomy, checked against Ocean and Nature                              |
| 08    | Civilizations, Archaeology, Wonders            | Ancient cultures, excavation methods and architectural landmarks                                    |
| 09    | Instruments, Performance, Photography          | Instrument playing, stage movement and photographic techniques                                      |
| 10    | Cuisine, Desserts, Fruits, Vegetables          | Dishes, sweets and produce beyond the Cafe roster                                                   |
| 11    | Robotics, Machinery, Construction, Energy      | Robot mechanisms, industrial machinery, building and power generation                               |
| 12    | Systems, Browsers, Communication, Productivity | Operating systems, browsers, messaging and productivity software                                    |
| 13    | Minerals, Formations, Volcanoes, Fossils       | Geology and preserved remains, separate from living species and dinosaur reconstructions            |
| 14    | Festivals, Holidays, Traditions                | Community events, holiday observances and traditional crafts                                        |
| 15    | Camping, Exploration, Survival, Extreme        | Outdoor equipment, navigation, survival techniques and extreme activities                           |
| Last  | Playground & docs portal                       | All 1,177 companions integrated in `playground/` alongside the Fumadocs `/docs` documentation site. |

## Subject boundaries

| Group         | Include                                                                                                            | Keep in the existing collection                                                        |
| ------------- | ------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------- |
| Dinosaurs     | Dinosaur species with distinct anatomy and locomotion, starting with Triceratops, Ankylosaurus and Parasaurolophus | Dragons in Fantasy and modern marine animals in Ocean                                  |
| Science       | Lab phenomena such as refraction, magnetism and chemical reactions                                                 | Studio's microscope, Cyber hardware and Space instruments                              |
| Weather       | Atmospheric events such as wind-driven rain, a fog bank and a tornado                                              | Nature's raincloud, snowflake and dew. Cloud covers hosting platforms                  |
| Celestial     | Recognizable constellation patterns such as Lyra, Cygnus and Cassiopeia                                            | Space's planets, moons, pulsars, spacecraft and deep-sky objects                       |
| Mythology     | Traditional beings such as the Minotaur, Garuda and Anubis, with original designs                                  | Fantasy's generic dragon, wizard and enchanted artifacts. Celestial owns star patterns |
| Haunted       | Original apparitions tied to places, such as a phantom corridor or a moving shadow                                 | Fantasy's haunted terminal and enchanted candle. Mythology owns named legendary beings |
| Sports        | Techniques such as a tennis serve, fencing lunge and archery draw                                                  | Arcade's racing helmet, bullseye board and trophy                                      |
| Professions   | Work routines such as a tailor fitting a sleeve or a beekeeper inspecting a hive                                   | Studio's tools, Everyday appliances and Fantasy's forge smith                          |
| Databases     | Database engines such as PostgreSQL, Redis and SQLite                                                              | Languages' SQL and Cloud's managed platforms such as Supabase and Firebase             |
| Observability | Metrics, tracing and logs such as Prometheus, Jaeger and Loki                                                      | DevTools' Sentry and Cloud's orchestration platforms                                   |

## Before starting a collection

1. Record the inspiration, ID, silhouette, personality and signature motion. Search the entire roster and all other planned groups, including aliases and related concepts. Resolve ambiguous subjects before drawing.
2. Run the catalog validator and compare resting and animated frames. Duplicate text and matching layers can be detected mechanically. Related ideas and similar motion need a visual review.
3. Keep each collection in a single expansion. The public-facing Weather designs belong to Discovery. The original internal fixture lives under `tests/fixtures/` and is excluded from expansion discovery.
4. Run the [package checks](characters.md#checking-catalog-growth) and verify a clean consumer before any release. Keep playground catalog generation (`npm run sync:catalog --prefix playground`), snippets, and `/docs` pages synchronized.

Check future IDE, food, music and holiday proposals against DevTools, Cafe, Everyday, Culinary World, Creative Arts and Celebration.
