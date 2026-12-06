# EmpireCraft God Items

A Minecraft Bedrock add-on that adds custom god-tier items to EmpireCraft.

## Features

### Done

- [x] Full regolith integration

### In Progress

- [ ] Ender Axe
- [ ] Freeze Bow
- [ ] Siphon Mace

### To Do

- [ ] Turtle master shield
- [ ] shield breaker axe
- [ ] windburst mace
- [ ] lifestealer
- [ ] xp sword
- [ ] web shooter
- [ ] half-time item
- [ ] curse of the black pearl
- [ ] Document item crafting or acquisition methods on the website using a gh-pages branch
- [ ] Add language translations to addon

## Build the Project

1. Download or clone this repository.

```bash
git clone https://github.com/EmpirecraftMc/God-Items.git
```

1. Run the `build` profile using [Regolith](https://regolith-docs.readthedocs.io/en/latest/) to compile and package the add-on:

```bash
regolith run build
```

1. Download `build/God-Items.mcaddon` and import it into Minecraft Bedrock Edition.

The packs declare a minimum Minecraft Bedrock engine version of **26.60**.

## Repository Structure

- `packs/BP/` — item definitions and JavaScript behavior scripts.
- `packs/RP/` — item models, textures, and other visual resources.
- `packs/data/` — Regolith data files, if required by a future filter.
- `config.json` — Regolith project configuration.

## Contributing

Contributions and suggestions are welcome. Open an issue to report a problem or propose an addition.

## Authors

- [EmpirecraftMc](https://github.com/EmpirecraftMc)
- [Cavell1234](https://github.com/Cavell1234)
- [SuperNobod87786](https://github.com/SuperNobod87786)

## Credit

- [Alien-Edds](https://github.com/Alien-Edds) for the [Custom-Bow template](https://github.com/Alien-Edds/Custom-Bows), of which [a modified version](https://github.com/SuperNobod87786/Custom-Bows) is used
