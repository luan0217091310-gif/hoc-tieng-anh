"""Đồ vật và chú capybara. Mỗi hàm nặn một thứ vào nhóm `g`."""
import math
import random
from dat_set import *

PI = math.pi


# ---------- Đồ vật ----------
def tai_nghe(g, color=CAM):
    g.ring(0.72, 0.085, color, (0, 0.62, 0), arc=(0, PI), size=(1, 1.08, 1))
    for s in (1, -1):
        g.tube(0.33, 0.33, 0.24, color, (s * 0.72, 0.42, 0), (0, 0, PI / 2), r=0.08)
        g.tube(0.27, 0.27, 0.2, KEM, (s * 0.57, 0.42, 0), (0, 0, PI / 2), r=0.08)
        g.tube(0.15, 0.15, 0.04, VANG, (s * 0.85, 0.42, 0), (0, 0, PI / 2), r=0.015)


def micro(g):
    g.tube(0.15, 0.1, 0.95, INK, (0, -0.42, 0), r=0.05); g.tube(0.2, 0.17, 0.12, CAM, (0, 0.09, 0), r=0.04)
    g.ball(0.3, "#e9dcc6", (0, 0.36, 0), rough=0.45)
    for i in range(3): g.ring(0.302 * math.cos((i - 1) * 0.55), 0.016, "#c9b697", (0, 0.36 + 0.3 * math.sin((i - 1) * 0.55), 0), (PI / 2, 0, 0))
    for i in range(4): g.ring(0.302, 0.013, "#c9b697", (0, 0.36, 0), (0, i * PI / 4, 0))
    g.ball(0.045, VANG, (0, -0.2, 0.145))


def nhac(g, color, at, size=0.5, turn=0.0):
    n = Nhom(at, (0, turn, 0.1), size, g)
    n.ball(0.17, color, (-0.17, 0, 0), (1.2, 0.88, 0.75)); n.ball(0.17, color, (0.35, 0.08, 0), (1.2, 0.88, 0.75))
    n.tube(0.04, 0.04, 0.62, color, (0, 0.32, 0)); n.tube(0.04, 0.04, 0.62, color, (0.51, 0.4, 0)); n.box(0.57, 0.14, 0.09, color, (0.255, 0.68, 0), (0, 0, 0.16))


def sach_mo(g, color=DO):
    for s in (1, -1):
        p = Nhom((s * 0.02, 0, 0), (0, 0, s * 0.2), 1, g)
        p.box(0.82, 0.05, 1.08, color, (s * 0.41, 0, 0), r=0.02); p.box(0.75, 0.11, 0.98, KEM, (s * 0.385, 0.08, 0), r=0.045)
        for i in range(5): p.box(0.52 if i % 4 else 0.34, 0.012, 0.045, "#cbb088", (s * 0.4 - (0 if i % 4 else 0.08), 0.14, -0.32 + i * 0.16), r=0.005)
    g.box(0.07, 0.012, 0.5, CAM, (0.1, 0.13, 0.5), (0.3, 0, 0.2), r=0.004)


def sach_kin(g, color, at=(0, 0, 0), turn=0.0, size=(0.95, 0.2, 0.7)):
    w, h, d = size
    p = Nhom(at, (0, turn, 0), 1, g)
    p.box(w, h * 0.2, d, color, (0, h * 0.4, 0), r=0.03); p.box(w, h * 0.2, d, color, (0, -h * 0.4, 0), r=0.03); p.box(0.06, h, d, color, (-w / 2 + 0.02, 0, 0), r=0.03)
    p.box(w - 0.09, h * 0.66, d - 0.08, KEM, (0.0, 0, 0), r=0.01)
    return p


def chong_sach(g):
    for i, (c, w, t) in enumerate([(BAC_HA_DAM, 1.15, 0.1), (CAM, 1.05, -0.12), (XANH_DUONG, 0.98, 0.16), (VANG, 0.86, -0.05)]): sach_kin(g, c, (0, 0.12 + i * 0.235, 0), t, (w, 0.23, 0.78))


def but_chi(g, color=VANG):
    g.tube(0.12, 0.12, 1.15, color, (0, 0.62, 0), r=0.015, seg=6); g.tube(0.125, 0.125, 0.12, "#d8cdb9", (0, 1.24, 0), r=0.02, metal=0.5, rough=0.35); g.tube(0.12, 0.12, 0.17, HONG, (0, 1.37, 0), r=0.05)
    g.tube(0.12, 0.035, 0.26, "#f0d2a0", (0, -0.08, 0), r=0.005, seg=24); g.tube(0.04, 0.004, 0.09, INK, (0, -0.24, 0), r=0.002, seg=24)


def vo(g, color=XANH_DUONG):
    g.box(0.95, 0.09, 1.25, color, (0, 0.045, 0), r=0.035); g.box(0.86, 0.05, 1.16, KEM, (0.02, 0.105, 0), r=0.02)
    for i in range(6): g.box(0.6, 0.012, 0.022, "#c9d9e2", (0.06, 0.132, -0.4 + i * 0.16), r=0.004)
    for i in range(7): g.ring(0.075, 0.02, INK, (-0.45, 0.1, -0.48 + i * 0.16), arc=(0, 2 * PI - 0.01))


def khoi_chu(g, letters=("A", "B", "C")):
    spots = [((-0.38, 0.36, 0.05), 0.18, CAM), ((0.4, 0.36, 0), -0.2, BAC_HA_DAM), ((0.02, 1.07, 0.02), 0.1, VANG)]
    for ch, (at, t, c) in zip(letters, spots):
        b = Nhom(at, (0, t, 0), 1, g); b.box(0.7, 0.7, 0.7, c, r=0.09); b.box(0.52, 0.52, 0.02, KEM, (0, 0, 0.35), r=0.09)
        b.text(ch, 0.62, INK, (0, -0.01, 0.37), depth=0.018)
        b.box(0.02, 0.52, 0.52, KEM, (0.35, 0, 0), r=0.09); b.text(ch, 0.62, INK, (0.37, -0.01, 0), (0, PI / 2, 0), depth=0.018)


def tao(g, at=(0, 0, 0), size=1.0):
    p = Nhom(at, (0, 0, 0), size, g)
    p.ball(0.2, DO, (-0.05, 0, 0), (1, 1.05, 0.7)); p.ball(0.2, DO, (0.06, 0, 0), (1, 1.05, 0.7)); p.tube(0.015, 0.02, 0.14, GO_DAM, (0.01, 0.24, 0), (0, 0, -0.2), r=0.005); p.ball(0.09, BAC_HA_DAM, (0.11, 0.25, 0), (1.2, 0.45, 0.4), (0, 0, 0.5))


def the_tu(g):
    for i, (c, x, t) in enumerate([(BAC_HA_DAM, -0.38, 0.3), (VANG, 0.38, -0.3), (KEM, 0, 0.02)]):
        k = Nhom((x, 0.72 - abs(x) * 0.12, i * 0.09 - 0.1), (-0.06, 0, t), 1, g); k.box(0.92, 1.28, 0.07, c, r=0.03)
        if i == 2: k.box(0.76, 0.66, 0.02, BAC_HA, (0, 0.2, 0.035), r=0.03); tao(k, (0, 0.17, 0.1), 1.05); k.text("apple", 0.28, INK, (0, -0.36, 0.04), font="en", depth=0.012)


def hop_the(g):
    """Hộp gỗ đựng thẻ từ của mình."""
    for z in (0.36, -0.36): g.box(1.35, 0.62, 0.08, GO, (0, 0.33, z), r=0.03)
    for x in (0.64, -0.64): g.box(0.08, 0.62, 0.72, GO_SANG, (x, 0.33, 0), r=0.03)
    g.box(1.3, 0.06, 0.7, GO_DAM, (0, 0.04, 0))
    for i, c in enumerate([KEM, BAC_HA, KEM, HONG, KEM, VANG]): g.box(1.05, 0.86, 0.05, c, (0.02 * (i % 3 - 1), 0.55 + (i % 3) * 0.05, 0.24 - i * 0.1), (-0.12, 0, 0), r=0.02)
    g.box(0.5, 0.24, 0.03, KEM, (0, 0.33, 0.41), r=0.03); g.text("A – Z", 0.19, INK, (0, 0.325, 0.43), depth=0.01)


def tu_dien(g):
    p = Nhom((0, 0.78, 0), (0, -0.35, 0), 1, g)
    p.box(1.08, 1.5, 0.1, XANH_DUONG, (0, 0, 0.24), r=0.04); p.box(1.08, 1.5, 0.1, XANH_DUONG, (0, 0, -0.24), r=0.04); p.box(0.1, 1.5, 0.56, XANH_DUONG, (-0.52, 0, 0), r=0.05); p.box(0.96, 1.4, 0.4, KEM, (0, 0, 0), r=0.01)
    p.box(0.78, 0.5, 0.03, KEM, (0.02, 0.24, 0.29), r=0.05); p.text("Aa", 0.44, INK, (0.02, 0.25, 0.31), depth=0.015); p.box(0.5, 0.05, 0.02, VANG, (0.02, -0.28, 0.295), r=0.01); p.box(0.34, 0.05, 0.02, VANG, (0.02, -0.42, 0.295), r=0.01)


def kinh_lup(g, r=0.42):
    g.ring(r, 0.07, VANG); g.tube(r, r, 0.03, "#d5edf5", (0, 0, 0), (PI / 2, 0, 0), r=0.005, glass=True); g.tube(0.07, 0.07, 0.1, VANG, (0, -r - 0.1, 0)); g.tube(0.09, 0.11, 0.62, GO_DAM, (0, -r - 0.44, 0), r=0.05)


def loa(g):
    g.tube(0.52, 0.17, 0.72, CAM, (0, 0, 0), (PI / 2 - 0.0, 0, 0), r=0.03); g.tube(0.44, 0.1, 0.1, KEM, (0, 0, 0.33), (PI / 2, 0, 0), r=0.02); g.ball(0.13, INK, (0, 0, 0.3))
    g.tube(0.19, 0.19, 0.3, KEM, (0, 0, -0.5), (PI / 2, 0, 0), r=0.05); g.box(0.12, 0.36, 0.14, INK, (0, -0.3, -0.42), (0.2, 0, 0), r=0.05)


def song(g, color, at, turn=0.0, size=1.0):
    p = Nhom(at, (0, turn, 0), size, g)
    for i in range(3): p.ring(0.28 + i * 0.2, 0.045, color, arc=(-0.7, 0.7))


def bong_noi(g, color, w=1.1, h=0.66, at=(0, 0, 0), words=None, tail=-1, turn=0.0, font="dam", size=0.4):
    p = Nhom(at, (0, turn, 0), 1, g)
    p.box(w, h, 0.2, color, r=0.095 if h < 0.5 else 0.099); p.shape([(-0.13, 0.05), (0.13, 0.05), (tail * 0.16, -0.24)], 0.1, color, (tail * w * 0.22, -h / 2, 0), r=0.03)
    if words: p.text(words, size, INK, (0, -0.01, 0.105), font=font, depth=0.012)
    else:
        for i in range(3): p.ball(0.065, INK, ((i - 1) * 0.24, 0, 0.1), (1, 1, 0.5))


def radio(g):
    g.box(1.6, 0.98, 0.56, DO, (0, 0.55, 0), r=0.14); g.box(1.42, 0.8, 0.05, KEM, (0, 0.55, 0.27), r=0.1)
    for x in (-0.4, 0.4): g.tube(0.27, 0.27, 0.06, INK, (x, 0.45, 0.29), (PI / 2, 0, 0)); g.ring(0.27, 0.035, VANG, (x, 0.45, 0.31)); g.tube(0.1, 0.1, 0.06, CAM, (x, 0.45, 0.32), (PI / 2, 0, 0))
    g.box(0.8, 0.13, 0.04, BAC_HA, (0, 0.83, 0.295), r=0.03); g.box(0.025, 0.11, 0.03, DO, (0.12, 0.83, 0.315), r=0.005)
    g.ring(0.5, 0.045, GO_DAM, (0, 1.02, 0), arc=(0.15, PI - 0.15), size=(1, 0.6, 1)); g.tube(0.018, 0.018, 0.95, "#d8cdb9", (0.62, 1.42, -0.14), (0, 0, -0.32), r=0.004, metal=0.6, rough=0.3); g.ball(0.045, VANG, (0.77, 1.88, -0.14))
    for x in (-0.6, 0.6): g.box(0.2, 0.08, 0.4, INK, (x, 0.04, 0), r=0.03)


def phim(g):
    g.box(1.5, 0.98, 0.12, "#4a4a5e", (0, 0.52, 0), r=0.06); g.box(1.3, 0.6, 0.03, KEM, (0, 0.44, 0.06), r=0.04); g.shape([(-0.16, -0.2), (-0.16, 0.2), (0.2, 0)], 0.05, CAM, (0.02, 0.44, 0.1), r=0.03)
    arm = Nhom((-0.72, 1.06, 0), (0, 0, 0.36), 1, g); arm.box(1.5, 0.24, 0.12, "#4a4a5e", (0.75, 0.13, 0), r=0.04); g.box(1.5, 0.2, 0.125, "#4a4a5e", (0, 1.0, 0), r=0.04)
    for i in range(4): arm.box(0.15, 0.235, 0.02, KEM, (0.27 + i * 0.36, 0.13, 0.055), (0, 0, -0.35), r=0.005); g.box(0.15, 0.19, 0.02, KEM, (-0.48 + i * 0.36, 1.0, 0.06), (0, 0, 0.35), r=0.005)


def gach(g):
    def brick(w, color, at):
        g.box(w, 0.36, 0.5, color, at, r=0.045)
        for i in range(round(w / 0.36)): g.tube(0.1, 0.1, 0.1, color, (at[0] - w / 2 + 0.18 + i * 0.36 + (w - round(w / 0.36) * 0.36) / 2, at[1] + 0.22, at[2]), r=0.025)
    brick(0.74, BAC_HA_DAM, (-0.56, 0.19, 0)); brick(1.08, CAM, (0.4, 0.19, 0)); brick(1.08, VANG, (-0.2, 0.56, 0)); brick(0.74, XANH_DUONG, (0.74, 0.56, 0)); brick(0.74, DO, (0.08, 0.93, 0))


def bac_thang(g):
    """Bốn bậc cao dần, mỗi bậc một tờ giấy nhiều chữ hơn bậc trước, bút chì đứng ở bậc cuối."""
    for i, c in enumerate((BAC_HA_DAM, VANG, XANH_DUONG, CAM)):
        x, h = -0.72 + i * 0.48, 0.24 + i * 0.27
        g.box(0.47, h, 0.82, c, (x, h / 2, 0), r=0.05); g.box(0.36, 0.025, 0.62, KEM, (x, h + 0.012, 0.02), r=0.01)
        for k in range(i + 1): g.box(0.25, 0.012, 0.045, INK, (x, h + 0.03, 0.22 - (i - k) * 0.13), r=0.004)
        g.box(0.3, 0.05 + i * 0.045, 0.02, KEM, (x, h * 0.5, 0.41), r=0.02)
    but_chi(Nhom((0.86, 1.32, -0.12), (0.12, 0, -0.3), 0.62, g), DO)


def nhat_ky(g):
    """Cuốn sổ bìa dày có dây chun, dải đánh dấu và ba dòng chữ trên nhãn."""
    p = Nhom((0, 0.78, 0), (-0.14, 0.32, 0.06), 1, g)
    for z in (0.14, -0.14): p.box(1.06, 1.4, 0.06, HONG, (0, 0, z), r=0.028)
    p.box(0.08, 1.4, 0.34, HONG, (-0.5, 0, 0), r=0.035); p.box(0.98, 1.3, 0.24, KEM, (0.015, 0, 0), r=0.02)
    p.box(0.72, 0.6, 0.02, KEM, (-0.02, 0.24, 0.175), r=0.05)
    for i, w in enumerate((0.5, 0.54, 0.36)): p.box(w, 0.05, 0.014, INK, (-0.05 - (0.54 - w) / 2, 0.4 - i * 0.15, 0.188), r=0.006)
    p.box(0.075, 1.43, 0.37, DO, (0.38, 0, 0), r=0.02); p.box(0.1, 0.34, 0.012, VANG, (-0.12, -0.82, 0.02), (0.1, 0, 0.06), r=0.004)
    but_chi(Nhom((0.8, 0.22, 0.42), (0.12, 0.2, 0.34), 0.68, g), CAM)


def dia_cau(g):
    parts = [(egg((0, 1.02, 0), (0.62, 0.62, 0.62)), XANH_DUONG, 0.01)]
    for c, r in [((0.1, 1.22, 0.56), (0.3, 0.2, 0.2)), ((0.28, 0.98, 0.52), (0.2, 0.28, 0.2)), ((-0.42, 1.06, 0.44), (0.17, 0.3, 0.2)), ((-0.32, 0.68, 0.42), (0.18, 0.13, 0.2)), ((0.55, 1.36, 0.1), (0.2, 0.2, 0.3))]: parts.append((egg(c, r), BAC_HA_DAM, 0.03, "son"))
    parts.append((egg((0, 1.6, 0.1), (0.3, 0.12, 0.3)), KEM, 0.04, "son"))
    g.soft(parts, (-0.75, 0.3, -0.75), (0.75, 1.75, 0.75), 0.024)
    g.ring(0.74, 0.045, VANG, (0, 1.02, 0), (0, 0, 0.4), arc=(-PI / 2, PI / 2)); g.tube(0.05, 0.05, 0.28, VANG, (0.0, 0.22, 0)); g.tube(0.3, 0.42, 0.13, GO_DAM, (0, 0.07, 0), r=0.05)


def ghi_chu(g):
    p = Nhom((0, 0.72, 0), (-0.12, 0.12, 0), 1, g)
    p.box(1.15, 1.42, 0.1, GO, r=0.05); p.box(1.03, 1.26, 0.03, KEM, (0, -0.03, 0.06), r=0.03); p.box(0.46, 0.16, 0.12, VANG, (0, 0.68, 0.05), r=0.05, metal=0.3, rough=0.4)
    p.box(0.44, 0.44, 0.02, VANG, (-0.24, 0.24, 0.09), (0, 0, 0.08), r=0.008); p.box(0.44, 0.44, 0.02, HONG, (0.25, 0.17, 0.095), (0, 0, -0.07), r=0.008); p.box(0.44, 0.44, 0.02, BAC_HA, (-0.2, -0.31, 0.095), (0, 0, -0.06), r=0.008)
    for x, y in ((-0.24, 0.24), (0.25, 0.17), (-0.2, -0.31)):
        for i in range(3): p.box(0.28 - i * 0.05, 0.025, 0.012, INK, (x - i * 0.02, y + 0.08 - i * 0.09, 0.108), r=0.003)
    b = Nhom((0.42, -0.42, 0.16), (0, 0, 0.55), 0.62, p); but_chi(b, CAM)


def de_thi(g):
    p = Nhom((0, 0.76, 0), (-0.1, 0, 0), 1, g)
    p.box(1.15, 1.5, 0.09, GO, r=0.06); p.box(1.0, 1.3, 0.04, KEM, (0, -0.05, 0.055), r=0.02); p.box(0.5, 0.15, 0.12, "#d8cdb9", (0, 0.7, 0.06), r=0.05, metal=0.5, rough=0.35)
    for i in range(4):
        y = 0.38 - i * 0.28
        p.box(0.16, 0.16, 0.02, [BAC_HA_DAM, BAC_HA_DAM, CAM, "#eadcc0"][i], (-0.32, y, 0.085), r=0.03); p.box(0.48 - (i % 2) * 0.1, 0.05, 0.012, "#cbb088", (0.12 - (i % 2) * 0.05, y, 0.08), r=0.01)
        if i < 2: p.line([(-0.37, y, 0.1), (-0.33, y - 0.04, 0.1), (-0.27, y + 0.05, 0.1)], 0.014, "#ffffff")


def dong_ho(g):
    p = Nhom((0, 0.78, 0), (0, 0, 0), 1, g)
    p.tube(0.62, 0.62, 0.36, DO, (0, 0, 0), (PI / 2, 0, 0), r=0.1); p.tube(0.5, 0.5, 0.04, KEM, (0, 0, 0.18), (PI / 2, 0, 0), r=0.01)
    for i in range(12): a = i * PI / 6; p.box(0.03, 0.1 if i % 3 == 0 else 0.05, 0.02, INK, (math.sin(a) * 0.41, math.cos(a) * 0.41, 0.205), (0, 0, -a), r=0.005)
    p.box(0.05, 0.3, 0.03, INK, (0.09, 0.09, 0.225), (0, 0, -0.8), r=0.015); p.box(0.04, 0.36, 0.03, CAM, (0, 0.16, 0.24), r=0.015); p.ball(0.05, CAM, (0, 0, 0.23))
    for s in (1, -1): p.ball(0.2, VANG, (s * 0.38, 0.6, 0), (1, 0.75, 1), (0, 0, -s * 0.6)); p.tube(0.05, 0.05, 0.26, GO_DAM, (s * 0.36, -0.62, 0), (0, 0, s * 0.45), r=0.02)
    p.ball(0.07, INK, (0, 0.74, 0)); p.tube(0.03, 0.03, 0.14, INK, (0, 0.66, 0))


def cup(g):
    def turn_shape(profile, color, at):
        import bpy
        me = bpy.data.meshes.new("tien"); n = 56
        v = [(r * math.cos(2 * PI * k / n), y, r * math.sin(2 * PI * k / n)) for r, y in profile for k in range(n)]
        f = [(i * n + k, (i + 1) * n + k, (i + 1) * n + (k + 1) % n, i * n + (k + 1) % n) for i in range(len(profile) - 1) for k in range(n)]
        me.from_pydata(v, [], f); o = bpy.data.objects.new("tien", me); bpy.context.collection.objects.link(o)
        for q in me.polygons: q.use_smooth = True
        return g._put(o, color, at, (0, 0, 0), metal=0.25, rough=0.35)
    turn_shape([(0.02, 0), (0.12, 0.02), (0.08, 0.12), (0.07, 0.24), (0.2, 0.34), (0.42, 0.55), (0.52, 0.85), (0.54, 1.12), (0.57, 1.15), (0.54, 1.18), (0.49, 1.14), (0.46, 0.85), (0.3, 0.55), (0.02, 0.42)], VANG, (0, 0.28, 0))
    for s in (1, -1): g.ring(0.26, 0.055, VANG, (s * 0.56, 1.05, 0), (0, 0 if s > 0 else PI, 0), arc=(-1.7, 1.5), metal=0.25, rough=0.35)
    g.tube(0.3, 0.36, 0.26, GO_DAM, (0, 0.14, 0), r=0.05); g.box(0.36, 0.13, 0.03, KEM, (0, 0.15, 0.335), r=0.02)
    star = [((0.2 if i % 2 == 0 else 0.09) * math.sin(i * PI / 5), (0.2 if i % 2 == 0 else 0.09) * math.cos(i * PI / 5)) for i in range(10)]
    g.shape(star, 0.05, CAM, (0, 1.12, 0.5), r=0.02)


def trong(g):
    """Trống trường: tiếng trống báo hết giờ học."""
    parts = [(egg((0, 0, 0), (0.78, 0.98, 0.78)), DO, 0.01)]
    p = Nhom((0, 1.02, 0), (0, 0, PI / 2), 1, g)
    import bpy
    me = bpy.data.meshes.new("tang"); n, prof = 64, [(0.56, -0.62), (0.64, -0.5), (0.72, -0.25), (0.75, 0), (0.72, 0.25), (0.64, 0.5), (0.56, 0.62)]
    v = [(r * math.cos(2 * PI * k / n), y, r * math.sin(2 * PI * k / n)) for r, y in prof for k in range(n)]
    f = [(i * n + k, (i + 1) * n + k, (i + 1) * n + (k + 1) % n, i * n + (k + 1) % n) for i in range(len(prof) - 1) for k in range(n)]
    me.from_pydata(v, [], f); o = bpy.data.objects.new("tang", me); bpy.context.collection.objects.link(o)
    for q in me.polygons: q.use_smooth = True
    p._put(o, DO, (0, 0, 0), (0, 0, 0))
    for s in (1, -1):
        p.tube(0.57, 0.57, 0.05, "#f2dcb4", (0, s * 0.62, 0), r=0.02); p.ring(0.6, 0.035, GO_DAM, (0, s * 0.57, 0), (PI / 2, 0, 0))
        for i in range(18): a = i * PI / 9; p.ball(0.032, VANG, (0.615 * math.cos(a), s * 0.53, 0.615 * math.sin(a)))
    for x in (0.42, -0.42):
        for s in (1, -1): g.box(0.1, 1.12, 0.1, GO_DAM, (x, 0.46, s * 0.42), (s * 0.42, 0, 0), r=0.03)
    for s in (1, -1): g.box(1.1, 0.09, 0.09, GO, (0, 0.2, s * 0.56), r=0.03)


def dui(g):
    g.tube(0.04, 0.05, 0.8, GO_SANG, (0, 0.3, 0)); g.ball(0.13, KEM, (0, 0.76, 0))


def cap(g):
    g.box(1.15, 1.2, 0.5, CAM, (0, 0.64, 0), r=0.2); g.box(1.0, 0.56, 0.12, "#d9772f", (0, 0.92, 0.25), r=0.055); g.box(0.78, 0.42, 0.14, "#d9772f", (0, 0.36, 0.27), r=0.06)
    g.box(0.16, 0.16, 0.06, VANG, (0, 0.66, 0.33), r=0.03); g.ring(0.2, 0.05, GO_DAM, (0, 1.22, 0), arc=(0, PI)); g.box(0.4, 0.1, 0.03, KEM, (0, 0.4, 0.35), r=0.02)


def chau(g, bac=3, color=CAM):
    """Cây lớn dần theo số từ đã thuộc: 0 mới gieo, 1 nảy mầm, 2 có lá, 3 cây nhỏ, 4 cây xanh, 5 ra quả."""
    g.tube(0.52, 0.38, 0.6, color, (0, 0.3, 0), r=0.05); g.tube(0.58, 0.56, 0.16, color, (0, 0.62, 0), r=0.05); g.tube(0.48, 0.48, 0.05, "#7a4b2b", (0, 0.69, 0), r=0.02)
    LA, LA_SANG = "#8fb573", "#b4d08f"
    def leaf(at, r, turn, c=LA): g.ball(r, c, at, (1.55, 0.6, 0.85), turn)
    if bac == 0: g.ball(0.09, "#e9c98d", (0, 0.76, 0.12), (1, 0.8, 0.8)); g.ball(0.07, "#7a4b2b", (0.18, 0.72, 0.1)); g.ball(0.06, "#7a4b2b", (-0.2, 0.72, 0.05))
    if bac == 1: g.tube(0.03, 0.04, 0.3, LA, (0, 0.84, 0)); leaf((0.15, 1.02, 0), 0.13, (0, 0, 0.6), LA_SANG); leaf((-0.15, 1.0, 0), 0.13, (0, 0, -0.6), LA_SANG)
    if bac == 2:
        g.tube(0.04, 0.05, 0.7, LA, (0, 1.02, 0))
        for i in range(5): s = 1 if i % 2 else -1; leaf((s * 0.24, 0.92 + i * 0.13, 0.05 * (i % 3)), 0.17, (0, 0, s * 0.45), LA if i % 2 else LA_SANG)
        leaf((0, 1.46, 0), 0.14, (0, 0, PI / 2), LA_SANG)
    if bac >= 3:
        k = {3: 0.72, 4: 1.0, 5: 1.08}[bac]
        parts = [(limb((0, 0.62, 0), (0, 0.62 + 0.62 * k, 0), 0.1, 0.075), "#8a5a38", 0.01), (egg((0, 0.75 + 0.95 * k, 0), (0.56 * k, 0.5 * k, 0.5 * k)), LA, 0.05), (egg((0.38 * k, 0.75 + 0.72 * k, 0.1), (0.36 * k, 0.32 * k, 0.33 * k)), LA, 0.12), (egg((-0.4 * k, 0.75 + 0.78 * k, 0.08), (0.35 * k, 0.34 * k, 0.33 * k)), LA, 0.12), (egg((-0.05, 0.75 + 1.34 * k, 0.05), (0.38 * k, 0.33 * k, 0.34 * k)), LA_SANG, 0.16)]
        g.soft(parts, (-1, 0.5, -0.8), (1, 2.7, 0.8), 0.036)
        if bac == 5:
            for x, y, z in ((0.45, 1.5, 0.42), (-0.42, 1.62, 0.42), (0.05, 1.85, 0.52), (-0.1, 1.38, 0.5), (0.5, 1.9, 0.2), (-0.2, 2.2, 0.32)): g.ball(0.105, DO, (x, y, z)); g.ball(0.03, "#ffffff", (x - 0.03, y + 0.04, z + 0.09))


def giay_vun(g, seed=3, n=46, low=0.4, high=3.6, wide=2.1):
    rnd = random.Random(seed)
    for i in range(n):
        x, y = rnd.uniform(-wide, wide), rnd.uniform(low, high)
        if abs(x) < 1.15 and y < 3.15: x = math.copysign(rnd.uniform(1.2, wide), x)
        c = [CAM, VANG, BAC_HA_DAM, HONG, XANH_DUONG][i % 5]; t = (rnd.uniform(0, 3), rnd.uniform(0, 3), rnd.uniform(0, 3)); z = rnd.uniform(-0.7, 0.5)
        if i % 3: g.box(0.14, 0.08, 0.02, c, (x, y, z), t, r=0.01)
        else: g.ball(0.05, c, (x, y, z))


# ---------- Capybara ----------
def capy(g, tay=None, khuyu=None, dau=(0, 0, 0), mat="mo", mieng="cuoi", kinh=False, tai=True, ngoi=True):
    """tay: vị trí hai bàn tay [phải người xem, trái]. mat: mo, cuoi, ngu, len. mieng: cuoi, mo, o, bang."""
    R, L = tay or ((0.42, 1.06, 1.06), (-0.42, 1.06, 1.06))
    ER, EL = khuyu or ((0.66, 0.98, 0.72), (-0.66, 0.98, 0.72))
    neck = (0, 1.8, 0)
    h = lambda f: posed(f, neck, dau)
    parts = [
        (egg((0, 0.92, -0.05), (0.98, 1.0, 0.86)), FUR, 0.01), (egg((0, 1.5, 0), (0.74, 0.66, 0.66)), FUR, 0.3), (egg((0, 0.86, 0.62), (0.62, 0.68, 0.34)), LIGHT, 0.22, "son"),
        (h(block((0, 2.3, 0.12), (0.62, 0.52, 0.6), 0.4, (0.12, 0, 0))), FUR, 0.26), (h(block((0, 2.12, 0.78), (0.45, 0.38, 0.42), 0.3, (0.12, 0, 0))), FUR, 0.2), (h(egg((0, 2.16, 1.2), (0.4, 0.3, 0.2))), DARK, 0.16, "son"),
    ]
    for s in (1, -1): parts += [(h(egg((s * 0.52, 2.12, 0.72), (0.16, 0.13, 0.2))), CHEEK, 0.12, "son")]
    for s in (1, -1): parts += [(h(egg((s * 0.47, 2.86, -0.18), (0.17, 0.2, 0.12), (0, 0, -s * 0.35))), FUR, 0.09)]
    for s in (1, -1): parts += [(h(egg((s * 0.49, 2.88, -0.06), (0.09, 0.12, 0.07), (0, 0, -s * 0.35))), DARK, 0.05, "son")]
    for s, hand, elbow in ((1, R, ER), (-1, L, EL)):
        parts += [(limb((s * 0.74, 1.42, 0.16), elbow, 0.25, 0.2), FUR, 0.14), (limb(elbow, hand, 0.2, 0.17), DARK, 0.1)]
    if ngoi:
        for s in (1, -1): parts += [(egg((s * 0.66, 0.36, 0.42), (0.42, 0.38, 0.62), (0, s * 0.3, 0)), FUR, 0.16), (egg((s * 0.82, 0.26, 1.0), (0.24, 0.25, 0.3), (0, s * 0.3, 0)), FOOT, 0.14)]
    g.soft(parts, (-1.95, -0.1, -1.15), (1.95, 3.75, 1.95), 0.034)

    d = Nhom(neck, dau, 1, g); up = lambda x, y, z: (x, y - neck[1], z)
    for s in (1, -1):
        e = Nhom(up(s * 0.46, 2.5, 0.655), (0, s * 0.42, 0), 1, d)
        if mat in ("mo", "len"): e.ball(0.105, INK, (0, 0.03 if mat == "len" else 0, 0.055), (0.86, 1.08, 0.62), rough=0.22); e.ball(0.034, "#ffffff", (0.024, 0.08 if mat == "len" else 0.045, 0.112), glow=0.6)
        else: e.ring(0.1, 0.027, INK, (0, -0.05 if mat == "cuoi" else 0.05, 0.1), arc=(0.25, PI - 0.25) if mat == "cuoi" else (PI + 0.25, 2 * PI - 0.25))
        if mat == "len": e.ring(0.13, 0.022, DARK, (0, 0.1, 0.075), arc=(0.7, PI - 0.7))
        d.ball(0.05, INK, up(s * 0.15, 2.34, 1.17), (1.1, 0.75, 0.6))
        if mieng == "cuoi": d.ring(0.078, 0.019, INK, up(s * 0.075, 2.14, 1.2), (0.1, 0, 0), arc=(PI + 0.1, 2 * PI - 0.1))
        if kinh: e.ring(0.2, 0.027, INK, (0, 0, 0.14))
    if mieng == "mo": d.ball(0.15, "#7a2f24", up(0, 2.06, 1.13), (1.05, 0.95, 0.55)); d.ball(0.1, "#f08d7c", up(0, 1.99, 1.17), (1.05, 0.55, 0.45))
    if mieng == "o": d.ball(0.075, "#7a2f24", up(0, 2.08, 1.17), (0.9, 1.1, 0.5))
    if mieng == "bang": d.ring(0.12, 0.019, INK, up(0, 2.0, 1.2), (0.1, 0, 0), arc=(0.6, PI - 0.6))
    if kinh: d.box(0.42, 0.035, 0.035, INK, up(0, 2.53, 0.86), r=0.015)
    if tai:
        d.ring(0.76, 0.078, CAM, up(0, 2.24, -0.02), arc=(0, PI), size=(1, 1.0, 1.2))
        for s in (1, -1):
            d.tube(0.3, 0.3, 0.2, CAM, up(s * 0.78, 2.22, 0), (0, 0, PI / 2), r=0.07); d.tube(0.25, 0.27, 0.16, KEM, up(s * 0.67, 2.22, 0), (0, 0, PI / 2), r=0.06); d.tube(0.13, 0.13, 0.04, VANG, up(s * 0.89, 2.22, 0), (0, 0, PI / 2), r=0.015)
    return d


def sach_cam(g, color=DO):
    b = Nhom((0, 1.17, 1.16), (0.62, 0, 0), 0.72, g)
    sach_mo(b, color)
