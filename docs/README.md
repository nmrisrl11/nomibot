# NomiBot documentation

Explore the interactive **[Documentation Portal](https://try-nomibot.vercel.app/docs)** and **[Live Playground](https://try-nomibot.vercel.app/)**, or read the repository reference guides below:

- [Install and use NomiBot](npm.md) with React, a browser bundle, plain HTML, or optional `@nomibot/*` expansions.
- [Browse the character roster](characters.md) and learn how to add a companion or author an expansion.
- [Build and test optional expansion packages](../expansions/README.md) separately from the base library.
- [Verify and publish expansion packages](expansion-publishing.md) under the npm organization.
- [Review the collection release ledger](release-batches.md) and subject boundaries before planning new additions.
- [Read the changelog](../CHANGELOG.md) for release notes and migration guidance.

## Community

- [Get help](../SUPPORT.md) or [contribute a change](../CONTRIBUTING.md).
- Read the [code of conduct](../CODE_OF_CONDUCT.md) and [security policy](../SECURITY.md).

## Published expansion rosters

All 13 expansion packages are MIT-licensed and published at `1.0.0` (`peerDependencies.nomibot: "^0.6.0 || ^0.7.0 || ^1.0.0"`):

- [Discovery](discovery.md) (`@nomibot/discovery`) covers Dinosaurs, Science, Weather, and Celestial.
- [Legends & Mysteries](legends.md) (`@nomibot/legends`) covers Mythology and Haunted.
- [Skills & Sports](skills.md) (`@nomibot/skills`) covers Sports and Professions.
- [Infrastructure](infrastructure.md) (`@nomibot/infrastructure`) covers Databases and Observability.
- [Wildlife](wildlife.md) (`@nomibot/wildlife`) covers Mammals, Birds, Insects, and Reptiles.
- [Ancient World](ancient.md) (`@nomibot/ancient`) covers Civilizations, Archaeology, and Wonders.
- [Creative Arts](arts.md) (`@nomibot/arts`) covers Instruments, Performance, and Photography.
- [Culinary World](culinary.md) (`@nomibot/culinary`) covers Cuisine, Desserts, Fruits, and Vegetables.
- [Engineering](engineering.md) (`@nomibot/engineering`) covers Robotics, Machinery, Construction, and Energy.
- [Digital Universe](digital.md) (`@nomibot/digital`) covers Systems, Browsers, Communication, and Productivity.
- [Earth](earth.md) (`@nomibot/earth`) covers Minerals, Formations, Volcanoes, and Fossils.
- [Celebration](celebration.md) (`@nomibot/celebration`) covers Festivals, Holidays, and Traditions.
- [Adventure](adventure.md) (`@nomibot/adventure`) covers Camping, Exploration, Survival, and Extreme.

## Visual references

| Folder                                   | Contents                                            |
| ---------------------------------------- | --------------------------------------------------- |
| [Collection sheets](assets/collections/) | Developer Universe and expansion character previews |
| [Animations](assets/animations/)         | Twig, Core signatures and themed previews           |
| [Examples](assets/examples/)             | Default footer and custom credit screenshots        |

Keep preview files here so they stay outside the npm archive. See the [playground guide](../playground/README.md) for site development, the [interactive docs portal](https://try-nomibot.vercel.app/docs), and the [MIT License](../LICENSE).
