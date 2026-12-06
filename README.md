# EmpireCraft God Items

A Minecraft Bedrock add-on that adds custom god-tier items to EmpireCraft.

## Features

### Done
Nothing :\(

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
- [ ] Full regolith integration
- [ ] Document item crafting or acquisition methods on the website using a gh-pages branch

## Build the Project
> [!NOTE]
> Regolith has not been fully setup yet, this message will be removed later today

1. Download or clone this repository.
2. Run the `build` profile using [Regolith](https://regolith-docs.readthedocs.io/en/latest/) to compile and package the add-on:

```bash
regolith run build
```
3. Download the addon from the build directory and import both packs to your desired world.

The packs declare a minimum Minecraft Bedrock engine version of **26.60**.

## Repository Structure

- `ecGoditems-bp/` — item definitions and JavaScript behavior scripts.
- `ecGoditems-rp/` — item models, textures, and other visual resources.
- `config.json` — Regolith project configuration.

## Contributing

Contributions and suggestions are welcome. Open an issue to report a problem or propose an addition.

## Authors

- [EmpirecraftMc](https://github.com/EmpirecraftMc)
- Cavell1234
- SuperNobod87786

## Credit
- Alien-Edds for the Custom-Bow template, of which a modified version is used
