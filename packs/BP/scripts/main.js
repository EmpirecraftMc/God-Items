import "./Siphon Mace/detection.js";
import "./Freeze Bow/main.js";
import "./Ender Axe/main.js";
import { world, ItemStack } from "@minecraft/server";

world.afterEvents.entityDie.subscribe((event) => {
    const victim = event.deadEntity;
    const cause = event.damageSource;

    if (victim?.typeId !== "minecraft:player") return;
    const attacker = cause?.damagingEntity;
    if (!attacker || attacker.typeId !== "minecraft:player") return;

    const head = new ItemStack("minecraft:player_head", 1);
    head.nameTag = `§r${victim.name}'s Head`;
    head.setLore([`§7${victim.name} killed by ${attacker.name}`]);
    head.setDynamicProperty("victimName", victim.name);
    head.setDynamicProperty("killerName", attacker.name);
    victim.dimension.spawnItem(head, victim.location);
});

world.beforeEvents.playerInteractWithBlock.subscribe((event) => {
    if (event.itemStack?.typeId === "minecraft:player_head") {
        event.cancel = true;
    }
});