"""Liquid Glass 3D assets for Lumen Home.

Renders (Cycles, transparent PNG @2x):
  pill_<variant>.png  — thick glass capsule bodies used as button/field backgrounds
  glass_block.png     — iridescent rounded glass slab (reference image B)
  chip_<n>.png        — poker-chip style 3D coins (reference image B)

Usage:
  python render_assets.py [out_dir] [only=<name,...>] [samples=<n>]
Also saves the last-built scene of each asset as <name>.blend next to the PNGs.
"""
import math
import os
import sys

import bpy
from mathutils import Vector

ARGS = dict(a.split("=", 1) for a in sys.argv[1:] if "=" in a)
POS = [a for a in sys.argv[1:] if "=" not in a]
OUT = os.path.abspath(POS[0] if POS else "out")
ONLY = set(ARGS["only"].split(",")) if "only" in ARGS else None
SAMPLES = int(ARGS.get("samples", 96))
os.makedirs(OUT, exist_ok=True)


# ---------------------------------------------------------------- helpers
def hex_rgba(h, a=1.0):
    h = h.lstrip("#")
    srgb = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    lin = [c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in srgb]
    return (*lin, a)


def reset_scene(res_x, res_y):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    sc.render.engine = "CYCLES"
    sc.cycles.device = "CPU"
    sc.cycles.samples = SAMPLES
    sc.cycles.use_denoising = True
    sc.cycles.max_bounces = 16
    sc.cycles.transmission_bounces = 16
    sc.cycles.glossy_bounces = 8
    sc.cycles.caustics_refractive = True
    sc.cycles.caustics_reflective = True
    sc.render.film_transparent = True
    sc.cycles.film_transparent_glass = True
    sc.render.resolution_x = res_x
    sc.render.resolution_y = res_y
    sc.render.resolution_percentage = 100
    sc.render.image_settings.file_format = "PNG"
    sc.render.image_settings.color_mode = "RGBA"
    sc.view_settings.view_transform = "Standard"
    sc.view_settings.look = "None"
    world = bpy.data.worlds.new("World")
    sc.world = world
    world.use_nodes = True
    bg = world.node_tree.nodes["Background"]
    bg.inputs["Color"].default_value = hex_rgba("#DADDE4")
    bg.inputs["Strength"].default_value = 0.55
    return sc


def material(name, **kw):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    p = m.node_tree.nodes["Principled BSDF"]
    for k, v in kw.items():
        p.inputs[k].default_value = v
    return m, p


def glass_mat(name, tint="#FFFFFF", rough=0.02, ior=1.47, thin_film=0.0, dispersion=0.0):
    m, p = material(
        name,
        **{
            "Base Color": hex_rgba(tint),
            "Roughness": rough,
            "IOR": ior,
            "Transmission Weight": 1.0,
            "Thin Film Thickness": thin_film,
            "Thin Film IOR": 1.33,
        },
    )
    if dispersion:
        p.inputs["Transmission Dispersion Scale"].default_value = dispersion
        p.inputs["Transmission Dispersion Abbe Number"].default_value = 20.0
    return m


def gradient_emission(name, color_a, color_b, strength, x_span):
    """Emission that blends color_a -> color_b along object X."""
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    em = nt.nodes.new("ShaderNodeEmission")
    tc = nt.nodes.new("ShaderNodeTexCoord")
    sep = nt.nodes.new("ShaderNodeSeparateXYZ")
    mr = nt.nodes.new("ShaderNodeMapRange")
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    mr.inputs["From Min"].default_value = -x_span
    mr.inputs["From Max"].default_value = x_span
    ramp.color_ramp.elements[0].color = hex_rgba(color_a)
    ramp.color_ramp.elements[1].color = hex_rgba(color_b)
    nt.links.new(tc.outputs["Object"], sep.inputs[0])
    nt.links.new(sep.outputs["X"], mr.inputs["Value"])
    nt.links.new(mr.outputs["Result"], ramp.inputs["Fac"])
    nt.links.new(ramp.outputs["Color"], em.inputs["Color"])
    em.inputs["Strength"].default_value = strength
    nt.links.new(em.outputs[0], out.inputs["Surface"])
    return m


def stadium_curve(name, w, h, extrude, bevel, steps=48):
    """Pill outline in local XY, extruded along Z, converted to mesh."""
    r = h / 2
    cx = w / 2 - r
    pts = []
    for i in range(steps + 1):
        a = -math.pi / 2 + math.pi * i / steps
        pts.append((cx + r * math.cos(a), r * math.sin(a)))
    for i in range(steps + 1):
        a = math.pi / 2 + math.pi * i / steps
        pts.append((-cx + r * math.cos(a), r * math.sin(a)))
    cu = bpy.data.curves.new(name, "CURVE")
    cu.dimensions = "2D"
    cu.fill_mode = "BOTH"
    cu.extrude = extrude
    cu.bevel_depth = bevel
    cu.bevel_resolution = 10
    sp = cu.splines.new("POLY")
    sp.points.add(len(pts) - 1)
    for p, (x, y) in zip(sp.points, pts):
        p.co = (x, y, 0, 1)
    sp.use_cyclic_u = True
    ob = bpy.data.objects.new(name, cu)
    bpy.context.collection.objects.link(ob)
    bpy.context.view_layer.objects.active = ob
    ob.select_set(True)
    bpy.ops.object.convert(target="MESH")
    bpy.ops.object.shade_smooth()
    ob.select_set(False)
    return ob


def stadium_ring(name, w, h, radius, steps=48):
    """Thin tube following a pill outline (local XY)."""
    r = h / 2
    cx = w / 2 - r
    pts = []
    for i in range(steps + 1):
        a = -math.pi / 2 + math.pi * i / steps
        pts.append((cx + r * math.cos(a), r * math.sin(a)))
    for i in range(steps + 1):
        a = math.pi / 2 + math.pi * i / steps
        pts.append((-cx + r * math.cos(a), r * math.sin(a)))
    cu = bpy.data.curves.new(name, "CURVE")
    cu.dimensions = "3D"
    cu.bevel_depth = radius
    cu.bevel_resolution = 4
    sp = cu.splines.new("POLY")
    sp.points.add(len(pts) - 1)
    for p, (x, y) in zip(sp.points, pts):
        p.co = (x, y, 0, 1)
    sp.use_cyclic_u = True
    ob = bpy.data.objects.new(name, cu)
    bpy.context.collection.objects.link(ob)
    return ob


def rim_glow(name, color_a, color_b, strength, x_span, y_span):
    """Emission blending a->b along X, strongest along the bottom (-Y local)."""
    m = gradient_emission(name, color_a, color_b, 1.0, x_span)
    nt = m.node_tree
    em = next(n for n in nt.nodes if n.type == "EMISSION")
    tc = next(n for n in nt.nodes if n.type == "TEX_COORD")
    sep = nt.nodes.new("ShaderNodeSeparateXYZ")
    mr = nt.nodes.new("ShaderNodeMapRange")
    mr.inputs["From Min"].default_value = -y_span
    mr.inputs["From Max"].default_value = y_span
    mr.inputs["To Min"].default_value = strength
    mr.inputs["To Max"].default_value = strength * 0.12
    nt.links.new(tc.outputs["Object"], sep.inputs[0])
    nt.links.new(sep.outputs["Y"], mr.inputs["Value"])
    nt.links.new(mr.outputs["Result"], em.inputs["Strength"])
    return m


def area_light(name, loc, size, energy, color="#FFFFFF", target=(0, 0, 0), size_y=None):
    ld = bpy.data.lights.new(name, "AREA")
    ld.energy = energy
    ld.color = hex_rgba(color)[:3]
    ld.shape = "RECTANGLE"
    ld.size = size
    ld.size_y = size_y or size
    ob = bpy.data.objects.new(name, ld)
    bpy.context.collection.objects.link(ob)
    ob.location = loc
    look_at(ob, target)
    return ob


def look_at(ob, target):
    d = Vector(target) - Vector(ob.location)
    ob.rotation_euler = d.to_track_quat("-Z", "Y").to_euler()


def camera(loc, target, lens=85, ortho_scale=None):
    cd = bpy.data.cameras.new("Cam")
    cd.lens = lens
    if ortho_scale:
        cd.type = "ORTHO"
        cd.ortho_scale = ortho_scale
    ob = bpy.data.objects.new("Cam", cd)
    bpy.context.collection.objects.link(ob)
    ob.location = loc
    look_at(ob, target)
    bpy.context.scene.camera = ob
    return ob


def render(name):
    sc = bpy.context.scene
    sc.render.filepath = os.path.join(OUT, name + ".png")
    bpy.ops.render.render(write_still=True)
    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, name + ".blend"), compress=True)
    print("rendered", sc.render.filepath)


def want(name):
    return ONLY is None or name in ONLY or name.split("_")[0] in ONLY


# ---------------------------------------------------------------- pills
# (core, glow A, glow B, glass tint, core tint, core emission strength)
PILLS = {
    "primary":   ("dark",  "#2F4BFF", "#9A4DFF", "#F2F4FF", "#05060C", 0.00),
    "secondary": ("dark",  "#FF8A2A", "#E03BC8", "#FFF2F8", "#3B0A30", 0.06),
    "icon":      ("dark",  "#2EC5FF", "#2F6BFF", "#F0FAFF", "#06203F", 0.05),
    "field":     ("clear", "#DCE3F0", "#FFFFFF", "#FFFFFF", "#2A2C33", 0.00),
    "select":    ("dark",  "#E8D43A", "#2BD67B", "#F4FFF6", "#08170F", 0.04),
    "switch":    ("dark",  "#2F6BFF", "#B04DFF", "#F4F2FF", "#07081A", 0.02),
}
PILL_W, PILL_H, PILL_D = 3.8, 1.1, 0.30


def build_pill(variant):
    core_kind, ga, gb, tint, core_tint, core_em = PILLS[variant]
    sc = reset_scene(960, 360)
    rot = (math.radians(90), 0, 0)

    shell = stadium_curve("Shell", PILL_W, PILL_H, PILL_D / 2, 0.11)
    shell.rotation_euler = rot
    shell.data.materials.append(glass_mat("ShellGlass", tint, rough=0.0, ior=1.5, thin_film=120))

    inset = 0.16
    core = stadium_curve("Core", PILL_W - inset * 2, PILL_H - inset * 2, 0.04, 0.05)
    core.rotation_euler = rot
    core.location.y = 0.02
    if core_kind == "dark":
        cm, _ = material("CoreDark", **{
            "Base Color": hex_rgba(core_tint), "Roughness": 0.35,
            "Coat Weight": 0.6, "Coat Roughness": 0.08, "Specular IOR Level": 0.2,
            "Emission Color": hex_rgba(gb), "Emission Strength": core_em,
        })
    else:
        cm, _ = material("CoreClear", **{
            "Base Color": hex_rgba("#2A2C33"), "Roughness": 0.3,
            "Transmission Weight": 0.25, "IOR": 1.45, "Coat Weight": 0.5,
        })
    core.data.materials.append(cm)

    # colored light ring living in the gap between core and shell (refracted by the shell)
    ring = stadium_ring("GlowRing", PILL_W - 0.17, PILL_H - 0.17, 0.028)
    ring.rotation_euler = rot
    ring.location.y = 0.0
    strength = 12.0 if core_kind == "dark" else 1.6
    ring.data.materials.append(rim_glow("Glow", ga, gb, strength, PILL_W / 2, PILL_H / 2))

    # top rim glint strip
    glint = stadium_curve("Glint", PILL_W - 0.9, 0.035, 0.01, 0.0)
    glint.rotation_euler = rot
    glint.location = (0.15, -0.05, PILL_H / 2 - 0.09)
    gm, _ = material("GlintMat", **{"Emission Color": (1, 1, 1, 1), "Emission Strength": 1.4,
                                    "Base Color": (1, 1, 1, 1), "Alpha": 0.6})
    glint.data.materials.append(gm)

    # lighting: big top softbox, front fill, colored kickers under/behind
    bpy.context.scene.world.node_tree.nodes["Background"].inputs["Strength"].default_value = 0.22
    area_light("Top", (1.2, -0.6, 3.2), 5.0, 460, target=(0, 0, 0), size_y=1.6)
    area_light("Glint", (3.6, -2.5, 2.6), 0.8, 220, target=(1.4, 0, 0.3))
    area_light("KickA", (-2.4, 1.2, -1.2), 1.6, 520, color=ga)
    area_light("KickB", (2.4, 1.2, -1.2), 1.6, 520, color=gb)
    area_light("Back", (0, 3.5, 1.5), 4.0, 140)

    camera((0, -9.0, 1.6), (0, 0, -0.05), lens=74)
    render(f"pill_{variant}")


# ---------------------------------------------------------------- glass block
def build_block():
    sc = reset_scene(1200, 1000)
    bpy.ops.mesh.primitive_cube_add(size=2)
    ob = bpy.context.active_object
    ob.name = "GlassBlock"
    ob.scale = (1.5, 1.1, 0.48)
    bpy.ops.object.transform_apply(scale=True)
    bev = ob.modifiers.new("Bevel", "BEVEL")
    bev.width = 0.3
    bev.segments = 14
    bev.limit_method = "NONE"
    ob.modifiers.new("Sub", "SUBSURF").levels = 1
    bpy.ops.object.shade_smooth()
    ob.rotation_euler = (math.radians(14), math.radians(-6), math.radians(-22))
    ob.data.materials.append(glass_mat("BlockGlass", "#EAF7FF", rough=0.01, ior=1.52,
                                       thin_film=420, dispersion=1.0))

    # inner frosted inset (the recessed top face seen in the reference)
    bpy.ops.mesh.primitive_cube_add(size=2)
    inner = bpy.context.active_object
    inner.scale = (1.25, 0.82, 0.02)
    bpy.ops.object.transform_apply(scale=True)
    b2 = inner.modifiers.new("Bevel", "BEVEL")
    b2.width = 0.18
    b2.segments = 8
    inner.parent = ob
    inner.location = (0, 0, 0.44)
    im, _ = material("Inset", **{"Base Color": hex_rgba("#BDEBFF"), "Roughness": 0.0,
                                 "Transmission Weight": 1.0, "IOR": 1.4})
    inner.data.materials.append(im)

    # colored lights to bring out the rainbow / cyan refraction
    area_light("Key", (-1.5, -2.5, 4.5), 4.0, 900, target=(0, 0, 0))
    area_light("Cyan", (2.0, -0.5, -2.2), 3.5, 1600, color="#2FD0FF")
    area_light("Magenta", (-3.0, 1.5, -0.8), 2.0, 900, color="#FF4FD8")
    area_light("Warm", (2.5, 2.5, 1.0), 1.8, 600, color="#FFC46B")
    area_light("Rim", (0, 4, 2.5), 5.0, 360, color="#DCEBFF")

    camera((0, -6.2, 5.6), (0, 0, -0.1), lens=62)
    render("glass_block")


# ---------------------------------------------------------------- poker chips
CHIPS = {
    "16": ("#10131D", "#E9EDF5", "#1B2030"),   # center, insert, ring
    "12": ("#1D5BFF", "#EDF2FF", "#14244F"),
    "24": ("#E8780F", "#2A1606", "#B85A08"),
}


def chip_material(center, insert, ring):
    m = bpy.data.materials.new("Chip")
    m.use_nodes = True
    nt = m.node_tree
    N = nt.nodes
    L = nt.links
    p = N["Principled BSDF"]
    p.inputs["Roughness"].default_value = 0.22
    p.inputs["Coat Weight"].default_value = 1.0
    p.inputs["Coat Roughness"].default_value = 0.05
    tc = N.new("ShaderNodeTexCoord")
    sep = N.new("ShaderNodeSeparateXYZ")
    comb = N.new("ShaderNodeCombineXYZ")
    vlen = N.new("ShaderNodeVectorMath"); vlen.operation = "LENGTH"
    grad = N.new("ShaderNodeTexGradient"); grad.gradient_type = "RADIAL"
    mul = N.new("ShaderNodeMath"); mul.operation = "MULTIPLY"; mul.inputs[1].default_value = 8
    frac = N.new("ShaderNodeMath"); frac.operation = "FRACT"
    stripe = N.new("ShaderNodeMath"); stripe.operation = "LESS_THAN"; stripe.inputs[1].default_value = 0.34
    ringm = N.new("ShaderNodeMath"); ringm.operation = "GREATER_THAN"; ringm.inputs[1].default_value = 0.74
    both = N.new("ShaderNodeMath"); both.operation = "MULTIPLY"
    m1 = N.new("ShaderNodeMix"); m1.data_type = "RGBA"
    m2 = N.new("ShaderNodeMix"); m2.data_type = "RGBA"
    L.new(tc.outputs["Object"], sep.inputs[0])
    L.new(sep.outputs["X"], comb.inputs["X"])
    L.new(sep.outputs["Y"], comb.inputs["Y"])
    L.new(comb.outputs[0], vlen.inputs[0])
    L.new(tc.outputs["Object"], grad.inputs["Vector"])
    L.new(grad.outputs["Fac"], mul.inputs[0])
    L.new(mul.outputs[0], frac.inputs[0])
    L.new(frac.outputs[0], stripe.inputs[0])
    L.new(vlen.outputs["Value"], ringm.inputs[0])
    L.new(stripe.outputs[0], both.inputs[0])
    L.new(ringm.outputs[0], both.inputs[1])
    # center vs ring
    L.new(ringm.outputs[0], m1.inputs["Factor"])
    m1.inputs[6].default_value = hex_rgba(center)
    m1.inputs[7].default_value = hex_rgba(ring)
    # ring vs insert
    L.new(both.outputs[0], m2.inputs["Factor"])
    L.new(m1.outputs[2], m2.inputs[6])
    m2.inputs[7].default_value = hex_rgba(insert)
    L.new(m2.outputs[2], p.inputs["Base Color"])
    return m


def build_chip(label):
    center, insert, ring = CHIPS[label]
    sc = reset_scene(640, 640)
    bpy.ops.mesh.primitive_cylinder_add(vertices=128, radius=1.0, depth=0.3)
    chip = bpy.context.active_object
    bev = chip.modifiers.new("Bevel", "BEVEL")
    bev.width = 0.07
    bev.segments = 8
    bpy.ops.object.shade_smooth()
    chip.data.materials.append(chip_material(center, insert, ring))

    # inner raised lip ring
    bpy.ops.mesh.primitive_torus_add(major_radius=0.72, minor_radius=0.022,
                                     major_segments=128, minor_segments=12, location=(0, 0, 0.15))
    lip = bpy.context.active_object
    lm, _ = material("Lip", **{"Base Color": hex_rgba(insert), "Roughness": 0.2})
    lip.data.materials.append(lm)
    lip.parent = chip

    # number
    td = bpy.data.curves.new("Num", "FONT")
    td.body = label
    td.align_x = "CENTER"
    td.align_y = "CENTER"
    td.size = 0.78
    td.extrude = 0.02
    td.space_character = 0.92
    tx = bpy.data.objects.new("Num", td)
    bpy.context.collection.objects.link(tx)
    tx.location = (0, 0, 0.155)
    tx.parent = chip
    tm, _ = material("NumMat", **{"Base Color": hex_rgba("#FFFFFF"), "Roughness": 0.3})
    td.materials.append(tm)

    chip.rotation_euler = (math.radians(58), 0, 0)  # face toward camera, edge visible below

    area_light("Key", (-3.5, -1.0, 3.5), 2.5, 520)
    area_light("Fill", (3.5, -2.5, -0.5), 2.0, 140, color="#E8F0FF")
    area_light("Rim", (0, 3.0, 2.5), 3.0, 300)
    camera((0, -6.0, 0.4), (0, 0, -0.02), lens=78)
    render(f"chip_{label}")


# ---------------------------------------------------------------- main
if __name__ == "__main__":
    for v in PILLS:
        if want(f"pill_{v}"):
            build_pill(v)
    if want("glass_block"):
        build_block()
    for c in CHIPS:
        if want(f"chip_{c}"):
            build_chip(c)
