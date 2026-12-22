# Luck Engine — Game Design v0.1

## High concept
A 2D machine-building puzzle/sandbox for the browser. The player routes deterministic energy pulses through modular components, collects output, and uses the resulting material to expand the system.

## Player fantasy
“I can build a clever machine, watch it run, and improve it by understanding how its pieces interact.”

## Core loop
1. Choose a machine module.
2. Place it on the grid to create or alter a route.
3. Run the machine and observe pulses.
4. Collect Flux at the receiver.
5. Earn Alloy at fixed output milestones.
6. Reinvest Alloy in new modules and more efficient layouts.

## Prototype rules
- The Power Core emits one pulse at a regular, deterministic interval.
- Pulses travel one grid cell per simulation step.
- Empty cells stop a pulse.
- Conveyors preserve direction.
- Elbows turn pulses 90 degrees; their orientation selects clockwise or counter-clockwise.
- Splitters preserve the original route and create one side route.
- Amplifiers double pulse strength, capped at 8.
- The Collector converts pulse strength into Flux.
- Every 5 total Flux grants 2 Alloy.
- Initial construction budget: 14 Alloy.

## Explicit non-goals
- No casino or slot-machine presentation.
- No betting, wagers, deposits, cash-out, or real-money value.
- No loot boxes or paid random rewards.
- No random reward outcomes in the core loop.
- No copying another game's code, art, sound, name, or distinctive presentation.

## Prototype success criteria
- A first-time player understands the goal within 10 seconds.
- A player can place, rotate, remove, run, and pause modules without a tutorial video.
- The first successful pulse route is achievable in under 2 minutes.
- A full 10-Flux first milestone is achievable and clearly communicated.
- The game is usable with mouse, touch, and keyboard.
- Layout remains readable at phone, tablet, and desktop sizes.

## Open design questions for later playtests
- Should the first experiment be a guided 10-Flux objective or an open sandbox?
- Should modules have upkeep/energy constraints, or should complexity come only from routing?
- Which new module adds the most meaningful choice: capacitor, delay gate, bridge, or recycler?
