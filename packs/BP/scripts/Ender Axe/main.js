import { world } from "@minecraft/server";

world.afterEvents.itemUse.subscribe(({ source: player, itemStack }) => {
  if (!itemStack || itemStack.typeId !== "ec:ender_axe") return;
  const cooldown = itemStack.getComponent("minecraft:cooldown");
  if (!cooldown || player.getItemCooldown(cooldown.cooldownCategory) > 0) return;
  const dir = player.getViewDirection();
  const pearl = player.dimension.spawnEntity("minecraft:ender_pearl", player.getHeadLocation());
  const proj = pearl.getComponent("minecraft:projectile");
  proj.owner = player;
  proj.shoot({ x: dir.x * 1.5, y: dir.y * 1.5, z: dir.z * 1.5});

  cooldown.startCooldown(player);
});
