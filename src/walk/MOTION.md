# Rooftop character data

* kit.json contains the simplified, reweighted body from MakeHuman Community base.obj (CC0, Data Collection AB). Both players share this body with different kits, proportions and poses. https://github.com/makehumancommunity/makehuman/blob/master/makehuman/data/3dobjs/base.obj
* strike.json uses CMU Graphics Lab capture 10_03 (NSF EIA-0196217), from the BVH conversion at https://github.com/una-dinosauria/cmu-mocap/blob/master/data/010/10_03.bvh . Frames 40–223 were resampled, rotated and retargeted, with extra keys at contact.
* dive.json is a separate motion dataset derived from Monteiro et al. (2021), Penalty feet positioning rule modification and laterality effect on soccer goalkeepers' diving kinematics, voluntary_01 trial 1. Original data and source at https://github.com/rafaellmmonteiro/DataDivingGoalkeepers . GPL-3.0, see dive.LICENSE. Modified January 2027 to extract pelvis-relative joint positions in millimetres at 40 Hz from the segment centres of mass. The editable JSON keys are the source form. The measured takeoff and reach are mirrored, blended and extended with a simulated landing for gameplay.

Both clips order joints as pelvis, neck, then hip, knee, ankle, shoulder, elbow and wrist for each side. The game adapts the root position and blends poses to fit the rooftop.
