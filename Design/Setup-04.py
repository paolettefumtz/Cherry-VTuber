"""Run in Blender's Text Editor. Creates empty collections only."""
import bpy

def branch(parent, name):
    group = parent.children.get(name)
    if group is None:
        group = bpy.data.collections.new(name)
        parent.children.link(group)
    return group

root = branch(bpy.context.scene.collection, "Vampire04")
def parts(group, names, side=""):
    parent = branch(root, group + side)
    for name in names.split():
        branch(parent, "V04_" + name + side)

parts("Reference", "FrontGuide")
parts("Head", "FaceBase Nose FringeCenter BackHair Crown")
parts("Mouth", "UpperLip LowerLip Cavity Tongue UpperTeeth")
parts("Glasses", "Bridge")
parts("Outfit", "Torso Collar Waistcoat GemSetting Gem GemGlint Chain SkirtBase SkirtFront SkirtBack")
for side in (".L", ".R"):
    parts("Eye", "White IrisBase Facets Pupil StarMain StarsPale StarsMedium StarsDeep UpperLid LowerLid UpperLash LashTint LowerLash Brow Cheek", side)
    parts("Accessories", "Ear Cuff Hoop Lens LensGlint Temple", side)
    parts("Hair", "Fringe CheekLock Nape Underlayer", side)
    parts("Body", "Shoulder Sleeve CuffShirt Hand Lapel Ribbon Leg Sock Boot", side)
    parts("Smile", "Fang", side)
