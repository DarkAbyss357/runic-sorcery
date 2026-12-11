# Runic Array Workshop

## [Launch Runic Sorcery](https://darkabyss357.github.io/runic-sorcery/)

Open `index.html` in a browser with `styles.css` and `app.js` in the same folder.

The effect ring holds **Keys**, which define what a spell acts with, and **Conditions**, which define what happens to the payload. Choose a Key such as Fire, Light, Sound, or Water and combine it with Conditions such as Shape and Propel.

Each circle routes its source to a Key using **Power**, then uses **Signal** to go from the Key through logic to a Condition. To add another Condition, route the previous Condition through a logic rune. For an older array with direct Effect links, select each linked pair, click **Disconnect selected pair**, and reconnect it through logic.

## Build a Fireball

1. Place **Essence** in the center. Place **Fire**, **Shape**, and **Propel** on the effect ring. Place **THEN** and **AND** on the logic ring.
2. Select Essence first and Fire second. Choose **Power** and click **Connect selected**.
3. Add four **Signal** links in order: Fire → THEN, THEN → Shape, Shape → AND, and AND → Propel.
4. Essence provides 100 Obels. Review or edit the rune costs in their inspectors. If a rune requires an affinity, route it separately from a matching source.

**THEN** specifies order in the chain. **AND** defaults to **Continue spell chain** for new runes. To use it as a Boolean gate, select **Require both inputs** in its inspector. The analyzer checks the array and displays the effect flow.

## Casting budget

Each source contributes 100 Obels to its power pool. Default costs are 10 Obels per Key, 5 per Condition, and 2 per logic rune. A saved positive base cost carries over numerically as an Obel cost.

Subtract the costs of all runes in the pool from the starting energy. The Key output receives two-thirds of the remainder, and the Conditions collectively consume one-third. With the default Fireball costs, the five runes cost 24 Obels, leaving 76 Obels. The analyzer displays about 50.67 Obels of Key output and 25.33 Obels for the Conditions.

Key and Condition activation costs are their base costs multiplied by size squared. Logic costs are fixed. Use each effect's **Allocation weight** to divide its pool across linked circles. For example, weights of 3 and 1 divide that pool 75% and 25%. An individual weight of 0 assigns that rune no Obels. Strength is assigned Obels multiplied by rune size.

Fire deals one d20 per 15 strength. True Fire deals one d20 per 7.5 strength and has a default base cost of 12 Obels. A fractional d20 is represented by the die whose average roll is closest, with no extra die for very small fractions. The analyzer rounds Obels for display and calculates strength and damage from the exact allocation.

Shape covers 5 square feet per point of strength. The analyzer shows the area and the radius of a circle with that area. Propel grants 2 feet of range per point of strength, measured from the caster to the center of the effect.

Every Key, Condition, and logic rune has a catalog cost and a purpose in its inspector. Damage Keys show their dice per 30 strength. Utility Keys describe their tabletop effect, with strength available under **Array details**. Contain, Aim, Impact, and Burst also show their hold duration, target count, trigger reach, or delay in the analyzer. The rune inspector lets you restore a catalog cost when an array has a different saved cost.

The **When cast** readout follows each powered Key through its linked logic and Conditions. It describes the payload, its linked actions, any logic triggers, and the calculated damage. The readout uses the current rune rules and allocation, and updates as you edit the array.
