"""Đồ nghề nặn đất sét trong Blender: khối mềm (SDF), khối cứng bo góc, chữ nổi, đèn và máy quay.
Mọi tọa độ theo kiểu y hướng lên, z hướng về người xem, giống scene.ts của trang đầu."""
import math
import bpy
import numpy as np
import openvdb
from mathutils import Euler, Vector

FUR, DARK, LIGHT, FOOT, CHEEK, INK = "#c0834a", "#8a5730", "#dba672", "#6f452a", "#e59a72", "#3a2618"
CAM, KEM, DO, XANH_DUONG, VANG, HONG, BAC_HA, BAC_HA_DAM = "#f0914a", "#fff5e0", "#dc6b54", "#7fb4cf", "#f3c057", "#f3b3a0", "#b9dcc4", "#8fc2a2"
GO, GO_DAM, GO_SANG, BANG = "#b97a48", "#8d5732", "#d9a066", "#17483a"

root = None


def rgb(hex_):
    return np.array([int(hex_[i:i + 2], 16) / 255 for i in (1, 3, 5)])


def linear(c):
    c = np.asarray(c, dtype=float)
    return np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)


# ---------- Khối mềm ----------
def _turn(p, r):
    x, y, z = p
    rx, ry, rz = r
    c, s = math.cos(-rz), math.sin(-rz); x, y = x * c - y * s, x * s + y * c
    c, s = math.cos(-ry), math.sin(-ry); x, z = x * c + z * s, -x * s + z * c
    c, s = math.cos(-rx), math.sin(-rx); y, z = y * c - z * s, y * s + z * c
    return x, y, z


def _at(c, f, r=(0, 0, 0)):
    return lambda p: f(_turn((p[0] - c[0], p[1] - c[1], p[2] - c[2]), r))


def egg(c, r, rot=(0, 0, 0)):
    def f(p):
        a = np.sqrt((p[0] / r[0]) ** 2 + (p[1] / r[1]) ** 2 + (p[2] / r[2]) ** 2)
        b = np.sqrt((p[0] / r[0] ** 2) ** 2 + (p[1] / r[1] ** 2) ** 2 + (p[2] / r[2] ** 2) ** 2)
        return a * (a - 1) / np.maximum(b, 1e-9)
    return _at(c, f, rot)


def block(c, h, ro, rot=(0, 0, 0)):
    def f(p):
        q = [np.abs(p[i]) - h[i] + ro for i in range(3)]
        out = np.sqrt(sum(np.maximum(v, 0) ** 2 for v in q))
        return out + np.minimum(np.maximum(np.maximum(q[0], q[1]), q[2]), 0) - ro
    return _at(c, f, rot)


def limb(a, b, ra, rb=None):
    rb = ra if rb is None else rb
    ab = [b[i] - a[i] for i in range(3)]
    n = sum(v * v for v in ab)
    def f(p):
        ap = [p[i] - a[i] for i in range(3)]
        t = np.clip(sum(ap[i] * ab[i] for i in range(3)) / n, 0, 1)
        return np.sqrt(sum((ap[i] - ab[i] * t) ** 2 for i in range(3))) - (ra + (rb - ra) * t)
    return f


def posed(f, pivot, r):
    return _at(pivot, lambda p: f((p[0] + pivot[0], p[1] + pivot[1], p[2] + pivot[2])), r) if any(r) else f


def field(parts, p):
    d = np.full(p[0].shape, 1e6)
    c = np.zeros(p[0].shape + (3,)) + rgb(parts[0][1])
    for part in parts:
        f, color, k = part[:3]
        e = f(p)
        h = np.clip(0.5 + 0.5 * (d - e) / k, 0, 1)
        c += (rgb(color) - c) * h[..., None]
        if len(part) < 4:
            d = d + (e - d) * h - k * h * (1 - h)
    return d, c


def soft(parts, low, high, step=0.032, rough=0.72):
    """Nặn một khối mềm. Mỗi phần: (hàm khoảng cách, màu, độ mềm khi hòa vào, 'son' nếu chỉ tô màu)."""
    axes = [np.arange(l, h, step) for l, h in zip(low, high)]
    p = np.meshgrid(*axes, indexing="ij")
    d, _ = field(parts, p)
    grid = openvdb.FloatGrid(background=float(step * 4))
    grid.copyFromArray(np.clip(d, -step * 4, step * 4).astype(np.float32))
    points, quads = grid.convertToQuads(isovalue=0.0)
    points = points * step + np.array(low)
    _, color = field(parts, [points[:, i] for i in range(3)])
    mesh = bpy.data.meshes.new("mem")
    mesh.from_pydata(points.tolist(), [], quads[:, ::-1].tolist())
    mesh.polygons.foreach_set("use_smooth", [True] * len(mesh.polygons))
    attr = mesh.color_attributes.new("mau", "FLOAT_COLOR", "POINT")
    attr.data.foreach_set("color", np.concatenate([linear(color), np.ones((len(color), 1))], 1).astype(np.float32).ravel())
    mesh.materials.append(clay(None, rough))
    o = bpy.data.objects.new("mem", mesh)
    bpy.context.collection.objects.link(o)
    o.parent = root
    m = o.modifiers.new("min", "SMOOTH"); m.factor = 0.5; m.iterations = 4
    return o


# ---------- Chất liệu ----------
_mats = {}


def clay(color, rough=0.62, metal=0.0, glow=0.0, glass=False):
    key = (color, rough, metal, glow, glass)
    if key in _mats:
        return _mats[key]
    m = bpy.data.materials.new(str(key)); m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Roughness"].default_value = rough
    b.inputs["Metallic"].default_value = metal
    b.inputs["Specular IOR Level"].default_value = 0.35
    if color is None:
        a = m.node_tree.nodes.new("ShaderNodeVertexColor"); a.layer_name = "mau"
        m.node_tree.links.new(a.outputs["Color"], b.inputs["Base Color"])
        b.inputs["Sheen Weight"].default_value = 0.25; b.inputs["Sheen Roughness"].default_value = 0.5
    else:
        b.inputs["Base Color"].default_value = (*linear(rgb(color)), 1)
    if glow:
        b.inputs["Emission Color"].default_value = (*linear(rgb(color)), 1); b.inputs["Emission Strength"].default_value = glow
    if glass:
        b.inputs["Alpha"].default_value = 0.28; b.inputs["Roughness"].default_value = 0.08
    _mats[key] = m
    return m


# ---------- Khối cứng ----------
class Nhom:
    """Một nhóm đồ vật, đặt và xoay cùng nhau."""

    def __init__(self, at=(0, 0, 0), turn=(0, 0, 0), size=1.0, cha=None):
        self.e = bpy.data.objects.new("nhom", None)
        bpy.context.collection.objects.link(self.e)
        self.e.parent = cha.e if cha else root
        self.e.location = at; self.e.rotation_mode = "ZYX"; self.e.rotation_euler = turn; self.e.scale = (size,) * 3

    def _put(self, o, color, at, turn, size=(1, 1, 1), **kw):
        o.parent = self.e; o.location = at; o.rotation_mode = "ZYX"; o.rotation_euler = turn; o.scale = size
        o.data.materials.clear(); o.data.materials.append(clay(color, **kw))
        return o

    def _bevel(self, o, r, seg=4):
        if r > 0:
            m = o.modifiers.new("bo", "BEVEL"); m.width = r; m.segments = seg; m.limit_method = "ANGLE"; m.angle_limit = 0.6
        for p in o.data.polygons: p.use_smooth = True
        n = o.modifiers.new("phang", "WEIGHTED_NORMAL"); n.keep_sharp = False

    def box(self, w, h, d, color, at=(0, 0, 0), turn=(0, 0, 0), r=0.05, **kw):
        bpy.ops.mesh.primitive_cube_add(size=1); o = bpy.context.object
        for v in o.data.vertices: v.co.x *= w; v.co.y *= h; v.co.z *= d
        self._bevel(o, min(r, w / 2.02, h / 2.02, d / 2.02))
        return self._put(o, color, at, turn, **kw)

    def tube(self, top, bottom, h, color, at=(0, 0, 0), turn=(0, 0, 0), r=0.03, seg=64, **kw):
        bpy.ops.mesh.primitive_cone_add(vertices=seg, radius1=bottom, radius2=top, depth=h); o = bpy.context.object
        for v in o.data.vertices: v.co = (v.co.x, v.co.z, -v.co.y)
        self._bevel(o, min(r, h / 2.02, max(top, bottom) / 2.02), 3)
        return self._put(o, color, at, turn, **kw)

    def ball(self, r, color, at=(0, 0, 0), size=(1, 1, 1), turn=(0, 0, 0), **kw):
        bpy.ops.mesh.primitive_uv_sphere_add(segments=40, ring_count=24, radius=r); o = bpy.context.object
        for p in o.data.polygons: p.use_smooth = True
        return self._put(o, color, at, turn, size, **kw)

    def ring(self, R, r, color, at=(0, 0, 0), turn=(0, 0, 0), arc=None, size=(1, 1, 1), **kw):
        """Vòng tròn hoặc cung, nằm trong mặt phẳng x-y. arc=(từ, tới) tính bằng radian."""
        a, b = arc or (0, 2 * math.pi)
        n = 40
        pts = [(R * math.cos(a + (b - a) * i / n), R * math.sin(a + (b - a) * i / n), 0) for i in range(n if arc is None else n + 1)]
        return self.line(pts, r, color, at, turn, closed=arc is None, size=size, **kw)

    def line(self, pts, r, color, at=(0, 0, 0), turn=(0, 0, 0), closed=False, size=(1, 1, 1), smooth=False, **kw):
        c = bpy.data.curves.new("duong", "CURVE"); c.dimensions = "3D"; c.bevel_depth = r; c.bevel_resolution = 5; c.use_fill_caps = True; c.resolution_u = 12
        s = c.splines.new("NURBS" if smooth else "POLY"); s.points.add(len(pts) - 1)
        for q, p in zip(s.points, pts): q.co = (*p, 1)
        s.use_cyclic_u = closed
        if smooth: s.use_endpoint_u = True; s.order_u = 3
        o = bpy.data.objects.new("duong", c); bpy.context.collection.objects.link(o)
        self._put(o, color, at, turn, size, **kw)
        if not closed:
            for p in (pts[0], pts[-1]):
                q = Vector([p[i] * size[i] for i in range(3)]); q.rotate(Euler(turn, "ZYX"))
                self.ball(r, color, tuple(q + Vector(at)), **kw)
        return o

    def shape(self, pts, depth, color, at=(0, 0, 0), turn=(0, 0, 0), r=0.04, **kw):
        """Miếng dày cắt theo đường viền trong mặt phẳng x-y."""
        c = bpy.data.curves.new("mieng", "CURVE"); c.dimensions = "2D"; c.fill_mode = "BOTH"; c.extrude = depth / 2; c.bevel_depth = r; c.bevel_resolution = 4
        s = c.splines.new("POLY"); s.points.add(len(pts) - 1)
        for q, p in zip(s.points, pts): q.co = (p[0], p[1], 0, 1)
        s.use_cyclic_u = True
        o = bpy.data.objects.new("mieng", c); bpy.context.collection.objects.link(o)
        return self._put(o, color, at, turn, **kw)

    def text(self, words, size, color, at=(0, 0, 0), turn=(0, 0, 0), font="dam", depth=0.02, **kw):
        c = bpy.data.curves.new("chu", "FONT"); c.body = words; c.font = FONTS[font]; c.size = size; c.align_x = "CENTER"; c.align_y = "CENTER"; c.extrude = depth; c.bevel_depth = 0.004
        o = bpy.data.objects.new("chu", c); bpy.context.collection.objects.link(o)
        return self._put(o, color, at, turn, **kw)

    def soft(self, parts, low, high, step=0.032):
        o = soft(parts, low, high, step); o.parent = self.e
        return o


FONTS = {}


def start(fonts):
    """Bàn trống: xóa hết, đặt lại đèn, máy quay và mặt sàn."""
    global root
    _mats.clear()
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    FONTS.clear()
    for name, path in fonts.items(): FONTS[name] = bpy.data.fonts.load(path)
    root = bpy.data.objects.new("goc", None); scene.collection.objects.link(root); root.rotation_euler = (math.pi / 2, 0, 0)

    world = bpy.data.worlds.new("troi"); scene.world = world; world.use_nodes = True
    world.node_tree.nodes["Background"].inputs[0].default_value = (*linear(rgb("#fffaf2")), 1)
    world.node_tree.nodes["Background"].inputs[1].default_value = 0.62

    def lamp(at, power, size, color):
        d = bpy.data.lights.new("den", "AREA"); d.energy = power; d.size = size; d.color = linear(rgb(color))
        o = bpy.data.objects.new("den", d); scene.collection.objects.link(o)
        o.location = (at[0], -at[2], at[1]); o.rotation_euler = (Vector((0, 0, 1.2)) - o.location).to_track_quat("-Z", "Y").to_euler()
    lamp((-4.2, 6.2, 5.2), 470, 3.4, "#fff8ee")
    lamp((5.5, 3.2, 4.2), 120, 4, "#fff0e2")
    lamp((1.5, 5.5, -5.5), 240, 3, "#fff3e0")

    bpy.ops.mesh.primitive_plane_add(size=40); floor = bpy.context.object
    # Mặt sàn chỉ để hắt sáng lên, không hiện trong ảnh. Bóng dưới chân vẽ thêm lúc nén ảnh.
    floor.visible_camera = False; floor.data.materials.append(clay("#f3e2c4", 0.9))

    r = scene.render
    r.engine = "CYCLES"; r.film_transparent = True; r.image_settings.file_format = "PNG"; r.image_settings.color_mode = "RGBA"
    scene.view_settings.view_transform = "Standard"
    prefs = bpy.context.preferences.addons["cycles"].preferences if "cycles" in bpy.context.preferences.addons else None
    if prefs is None:
        bpy.ops.preferences.addon_enable(module="cycles"); prefs = bpy.context.preferences.addons["cycles"].preferences
    prefs.compute_device_type = "OPTIX"; prefs.get_devices()
    for d in prefs.devices: d.use = d.type == "OPTIX"
    cy = scene.cycles; cy.device = "GPU"; cy.samples = 56; cy.use_denoising = True; cy.denoiser = "OPTIX"; cy.max_bounces = 5; cy.transparent_max_bounces = 8
    return floor


def shoot(path, look=(0, 1.3, 0), dist=10.5, turn=0.0, tilt=0.16, lens=70, size=(900, 900)):
    scene = bpy.context.scene
    cam = bpy.data.cameras.new("may"); cam.lens = lens
    o = bpy.data.objects.new("may", cam); scene.collection.objects.link(o); scene.camera = o
    x, y, z = math.sin(turn) * math.cos(tilt), math.sin(tilt), math.cos(turn) * math.cos(tilt)
    at = Vector((look[0] + x * dist, -(look[2] + z * dist), look[1] + y * dist)); to = Vector((look[0], -look[2], look[1]))
    o.location = at; o.rotation_euler = (to - at).to_track_quat("-Z", "Y").to_euler()
    scene.render.resolution_x, scene.render.resolution_y = size; scene.render.filepath = path
    bpy.ops.render.render(write_still=True)
