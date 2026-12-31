"""Danh sách tranh. Mỗi hàm bày đồ vào bàn rồi trả về chỗ đặt máy quay (bỏ trống thì dùng mặc định)."""
from do_vat import *

VAT = dict(look=(0, 0.75, 0), dist=6.4, turn=0.3, tilt=0.26)
CON = dict(look=(0, 1.5, 0), dist=11, turn=0.12, tilt=0.12)
TRANH = {}


def tranh(may, **doi):
    def ghi(f):
        def ve(g): f(g); return {**may, **doi}
        TRANH[f.__name__.replace("_", "-")] = ve
        return f
    return ghi


# ---------- Đồ vật ----------
@tranh(VAT)
def o_nghe(g): tai_nghe(Nhom((0, 0.12, 0), (-0.12, 0.2, 0), 1, g))
@tranh(VAT)
def o_noi(g): micro(Nhom((0, 0.95, 0), (0.1, 0, -0.45), 1.15, g)); song(g, VANG, (0.72, 1.35, 0.1), 0.2, 0.7)
@tranh(VAT, tilt=0.42)
def o_doc(g): sach_mo(Nhom((0, 0.3, 0), (0.5, 0, 0), 1.05, g))
@tranh(VAT, tilt=0.42)
def o_viet(g): vo(Nhom((0, 0, 0), (0, 0.25, 0), 1.05, g)); but_chi(Nhom((0.42, 0.42, 0.15), (0.25, 0.4, -0.75), 0.85, g))
@tranh(VAT)
def o_tu(g): khoi_chu(g)
@tranh(VAT)
def o_the_tu(g): the_tu(g)
@tranh(VAT)
def o_hop_the(g): hop_the(g)
@tranh(VAT)
def o_tu_dien(g): tu_dien(g); kinh_lup(Nhom((0.62, 0.72, 0.62), (-0.1, 0.1, 0.5), 0.72, g))
@tranh(VAT)
def o_loa(g): loa(Nhom((-0.12, 0.72, 0), (-0.12, 0.95, 0), 1.1, g)); song(g, VANG, (0.75, 0.86, 0.35), 0.1, 0.72)
@tranh(VAT)
def o_giao_tiep(g): bong_noi(g, KEM, 1.15, 0.7, (-0.22, 1.12, 0), "Hello!", -1); bong_noi(g, BAC_HA_DAM, 0.95, 0.6, (0.35, 0.42, 0.22), None, 1)
@tranh(VAT)
def o_truyen(g): chong_sach(g)
@tranh(VAT)
def o_podcast(g): radio(g)
@tranh(VAT)
def o_video(g): phim(g)
@tranh(VAT)
def o_ngu_phap(g): gach(g)
@tranh(VAT)
def o_chu_de(g): dia_cau(g)
@tranh(VAT)
def o_ghi_chu(g): ghi_chu(g)
@tranh(VAT)
def o_dong_ho(g): dong_ho(g)
@tranh(VAT)
def o_de_thi(g): de_thi(g)
@tranh(VAT)
def o_cup(g): cup(g)
@tranh(VAT, dist=7)
def o_trong(g): trong(g); dui(Nhom((0.95, 1.05, 0.75), (0.3, 0, 0.9), 0.9, g))
@tranh(VAT)
def o_cap(g): cap(g)
@tranh(VAT)
def o_kinh_lup(g): kinh_lup(Nhom((0, 1.05, 0), (0, 0, 0.6), 1.15, g))
for _b in range(6):
    TRANH[f"cay-{_b}"] = lambda g, b=_b: (chau(g, b), dict(look=(0, 1.2, 0), dist=8.4, turn=0.2, tilt=0.2))[1]


# ---------- Capybara ----------
@tranh(CON)
def c_doc(g): capy(g); sach_cam(g)
@tranh(CON)
def c_chao(g): capy(g, tay=((1.32, 2.5, 0.42), (-0.5, 0.92, 0.98)), khuyu=((1.18, 1.55, 0.3), (-0.72, 0.95, 0.6)), dau=(0, 0.05, 0.08), mieng="mo")
@tranh(CON)
def c_nghe(g):
    capy(g, tay=((0.98, 2.02, 0.32), (-0.98, 2.02, 0.32)), khuyu=((1.12, 1.35, 0.42), (-1.12, 1.35, 0.42)), dau=(0.02, 0, -0.1), mat="cuoi")
    nhac(g, CAM, (1.35, 2.75, 0.1), 0.62); nhac(g, BAC_HA_DAM, (-1.65, 2.35, 0), 0.5, 0.2); nhac(g, VANG, (1.6, 1.75, 0.2), 0.42)
@tranh(CON, turn=-0.2)
def c_noi(g):
    capy(g, tay=((0.42, 1.5, 1.22), (-1.2, 1.75, 0.6)), khuyu=((0.8, 1.05, 0.72), (-1.08, 1.12, 0.4)), dau=(-0.06, 0, 0), mieng="mo")
    micro(Nhom((0.36, 1.78, 1.5), (-0.35, 0, 0.28), 0.78, g)); song(g, VANG, (0.95, 2.35, 1.0), 0.0, 0.62)
@tranh(CON)
def c_viet(g):
    capy(g, tay=((0.5, 1.12, 1.12), (-0.5, 0.92, 1.15)), dau=(0.14, 0, 0.05))
    vo(Nhom((-0.12, 0.72, 1.5), (0.65, 0.05, 0), 0.92, g)); but_chi(Nhom((0.4, 1.05, 1.42), (0.35, 0, -0.5), 0.72, g), CAM)
@tranh(CON)
def c_the(g):
    capy(g, tay=((0.95, 1.6, 0.92), (-0.55, 1.0, 1.05)), khuyu=((0.98, 1.08, 0.6), (-0.7, 0.95, 0.65)), mat="cuoi")
    k = Nhom((1.05, 2.05, 1.08), (-0.05, -0.1, -0.12), 0.82, g); k.box(0.92, 1.24, 0.07, KEM, r=0.03); k.box(0.76, 0.62, 0.02, BAC_HA, (0, 0.2, 0.035), r=0.03); tao(k, (0, 0.17, 0.1), 1.0); k.text("apple", 0.28, INK, (0, -0.36, 0.04), font="en", depth=0.012)
    for i, c in enumerate((VANG, BAC_HA_DAM)): Nhom((-0.5 + i * 0.12, 1.12, 1.22 - i * 0.05), (0.2, 0.1, 0.25 - i * 0.22), 0.6, g).box(0.92, 1.24, 0.07, c, r=0.03)
@tranh(CON)
def c_nghi(g):
    capy(g, tay=((0.34, 1.62, 1.12), (-0.35, 0.95, 0.98)), khuyu=((0.62, 1.05, 0.88), (-0.68, 0.95, 0.6)), dau=(-0.04, 0.1, 0.16), mat="len", mieng="o")
    b = Nhom((1.45, 2.95, 0), (0, 0, 0.08), 1, g); b.box(0.9, 0.86, 0.2, VANG, r=0.099); b.text("?", 0.78, INK, (0, -0.02, 0.11), depth=0.02); g.ball(0.13, VANG, (1.02, 2.4, 0.1)); g.ball(0.08, VANG, (0.88, 2.12, 0.2))
@tranh(CON)
def c_dung(g): capy(g, tay=((0.92, 1.72, 0.98), (-0.92, 1.72, 0.98)), khuyu=((1.05, 1.12, 0.6), (-1.05, 1.12, 0.6)), dau=(0.08, 0, 0), mat="cuoi", mieng="mo")
@tranh(CON)
def c_thu_lai(g): capy(g, tay=((0.24, 1.2, 1.1), (-0.24, 1.2, 1.1)), dau=(0.02, 0.06, 0.2), mat="mo", mieng="cuoi")
@tranh(CON, dist=13, look=(0.1, 1.75, 0))
def c_mung(g):
    capy(Nhom((-0.55, 0, 0), size=0.95, cha=g), tay=((1.3, 2.62, 0.45), (-1.42, 2.7, 0.3)), khuyu=((1.2, 1.62, 0.35), (-1.2, 1.62, 0.3)), mat="cuoi", mieng="mo")
    trong(Nhom((1.6, 0, 0.35), (0, 0.5, 0), 0.92, g)); dui(Nhom((0.82, 2.3, 0.5), (0.1, 0, -0.9), 0.85, g)); giay_vun(g, wide=2.5)
@tranh(CON, look=(0, 1.25, 0))
def c_ngu(g):
    capy(g, tay=((0.3, 0.98, 1.05), (-0.3, 0.98, 1.05)), dau=(0.24, 0, 0.12), mat="ngu", mieng="cuoi")
    for i, s in enumerate((0.42, 0.58, 0.76)): g.text("z", s, VANG if i % 2 else CAM, (1.05 + i * 0.32, 2.45 + i * 0.42, 0.2), (0, 0, -0.15), depth=0.05)
@tranh(CON)
def c_thi(g):
    capy(g, tay=((0.95, 1.5, 0.92), (-0.62, 1.15, 1.08)), khuyu=((1.0, 1.05, 0.55), (-0.78, 1.0, 0.65)))
    dong_ho(Nhom((1.15, 1.42, 1.08), (0, -0.1, -0.05), 0.72, g)); de_thi(Nhom((-0.55, 0.42, 1.36), (-0.06, 0.2, 0.05), 0.74, g))
@tranh(CON)
def c_tim(g):
    capy(g, tay=((0.72, 1.62, 1.22), (-0.45, 0.98, 1.02)), khuyu=((0.95, 1.1, 0.75), (-0.68, 0.95, 0.65)), dau=(0, 0.04, -0.06), mieng="o"); kinh_lup(Nhom((0.58, 2.42, 1.42), (0, 0, 0.12), 0.88, g))
@tranh(CON, dist=12.4)
def c_video(g):
    capy(g, tay=((0.42, 1.02, 1.1), (-0.42, 1.02, 1.1)), dau=(0, 0.12, 0), mat="mo", mieng="mo"); phim(Nhom((1.75, 0, 0.55), (0, -0.35, 0), 0.92, g))
    b = Nhom((0, 0.85, 1.32), (0.1, 0, 0), 1, g); b.tube(0.36, 0.27, 0.56, DO, r=0.03); [b.box(0.09, 0.5, 0.02, KEM, (math.sin(a) * 0.335, 0, math.cos(a) * 0.335), (0.17, a, 0), r=0.005) for a in (-0.75, 0, 0.75)]; [b.ball(0.115, KEM if i % 3 else VANG, ((i % 4 - 1.5) * 0.16, 0.32 + (i // 4) * 0.09, (i // 4 - 1) * 0.15)) for i in range(12)]
@tranh(CON, dist=12.4, look=(0.25, 1.5, 0))
def c_podcast(g): capy(g, tay=((0.42, 1.02, 1.05), (-0.42, 1.02, 1.05)), dau=(0, 0.12, -0.08), mat="cuoi"); radio(Nhom((1.72, 0, 0.6), (0, -0.4, 0), 0.92, g)); nhac(g, VANG, (1.7, 2.2, 0.3), 0.5)
@tranh(CON, dist=12.4, look=(0.25, 1.5, 0))
def c_truyen(g): capy(g, kinh=True); sach_cam(g, XANH_DUONG); chong_sach(Nhom((1.75, 0, 0.35), (0, -0.2, 0), 1.0, g))
@tranh(CON, dist=12.4, look=(0.25, 1.5, 0))
def c_cay(g):
    capy(g, tay=((1.05, 1.42, 0.95), (-0.45, 1.02, 1.02)), khuyu=((1.05, 1.1, 0.5), (-0.68, 0.95, 0.65)), mat="cuoi"); chau(Nhom((1.85, 0, 0.7), size=0.86, cha=g), 4)
    b = Nhom((1.05, 1.62, 1.2), (0, 0, -0.35), 0.62, g); b.tube(0.3, 0.36, 0.5, BAC_HA_DAM, r=0.05); b.line([(0.28, -0.05, 0), (0.6, 0.12, 0), (0.78, 0.34, 0)], 0.06, BAC_HA_DAM); b.tube(0.16, 0.08, 0.1, BAC_HA_DAM, (0.82, 0.38, 0), (0, 0, -0.9)); b.ring(0.28, 0.045, BAC_HA_DAM, (-0.3, 0.05, 0), arc=(1.2, 5.1))
@tranh(CON, dist=12.4, look=(0.25, 1.5, 0))
def c_ngu_phap(g): capy(g, tay=((0.95, 1.55, 0.95), (-0.45, 1.0, 1.02)), khuyu=((1.02, 1.1, 0.55), (-0.68, 0.95, 0.65)), dau=(0, 0.1, 0)); gach(Nhom((1.85, 0, 0.5), (0, -0.3, 0), 0.92, g)); b = Nhom((1.0, 1.75, 1.12), (0, -0.2, 0.15), 0.8, g); b.box(0.74, 0.34, 0.5, DO, r=0.045); [b.tube(0.1, 0.1, 0.1, DO, (x, 0.21, 0), r=0.025) for x in (-0.18, 0.18)]
@tranh(CON, turn=-0.2)
def c_phat_am(g):
    capy(g, tay=((0.62, 1.55, 1.15), (-0.45, 1.0, 1.02)), khuyu=((0.9, 1.05, 0.7), (-0.68, 0.95, 0.65)), dau=(-0.05, 0.15, 0), mieng="mo"); loa(Nhom((0.62, 1.86, 1.55), (-0.1, 0.55, 0), 0.72, g)); song(g, VANG, (1.4, 2.15, 1.7), 0.3, 0.6)
@tranh(CON, dist=14, look=(0, 1.7, 0))
def c_giao_tiep(g):
    a, b = Nhom((-1.35, 0, 0), (0, 0.42, 0), 0.92, g), Nhom((1.35, 0, 0), (0, -0.42, 0), 0.92, g)
    capy(a, tay=((0.62, 1.45, 1.05), (-0.45, 1.0, 1.0)), khuyu=((0.9, 1.05, 0.6), (-0.68, 0.95, 0.6)), mieng="mo"); capy(b, dau=(0, 0, 0.08), mat="cuoi", tai=False); b.shape([(-0.2, 0.13), (0, 0.03), (0.2, 0.13), (0.2, -0.13), (0, -0.03), (-0.2, -0.13)], 0.1, DO, (0.42, 2.98, 0.0), (0, 0, -0.35), r=0.04)
    bong_noi(g, KEM, 1.3, 0.72, (-0.95, 3.55, 0), "Hello!", 1); bong_noi(g, BAC_HA_DAM, 1.0, 0.62, (1.2, 3.4, 0), "Hi!", -1)
@tranh(CON, dist=12.4, look=(0.25, 1.5, 0))
def c_chu_de(g): capy(g, tay=((1.0, 1.35, 0.85), (-0.45, 1.0, 1.02)), khuyu=((1.02, 1.08, 0.5), (-0.68, 0.95, 0.65)), dau=(0, 0.14, 0)); dia_cau(Nhom((1.75, 0, 0.6), (0, -0.2, 0), 1.05, g))
@tranh(CON)
def c_ghi_chu(g): capy(g, tay=((0.62, 1.2, 1.1), (-0.62, 1.05, 1.1)), dau=(0.06, 0, 0.04)); ghi_chu(Nhom((0, 0.42, 1.28), (0, 0, 0), 0.82, g))
@tranh(CON)
def c_cap(g):
    capy(g, tay=((1.3, 2.45, 0.42), (-0.62, 1.32, 0.98)), khuyu=((1.18, 1.52, 0.3), (-0.85, 1.0, 0.6)), mat="cuoi", mieng="mo"); cap(Nhom((-1.35, 0, 0.75), (0, 0.35, 0), 0.92, g))
@tranh(CON)
def c_giao_vien(g): capy(g, tay=((0.95, 1.6, 0.92), (-0.5, 1.05, 1.08)), khuyu=((1.0, 1.08, 0.55), (-0.72, 0.98, 0.65)), kinh=True, tai=False); de_thi(Nhom((-0.42, 0.42, 1.32), (-0.05, 0.12, 0.04), 0.74, g)); but_chi(Nhom((0.98, 1.62, 1.12), (0, 0, 0.25), 0.6, g), DO)
@tranh(CON)
def c_loi(g):
    capy(g, tay=((0.72, 1.35, 1.02), (-0.72, 1.35, 1.02)), khuyu=((0.95, 1.02, 0.6), (-0.95, 1.02, 0.6)), dau=(0.03, 0, 0.12), mat="len", mieng="bang")
    for s, c in ((1, CAM), (-1, KEM)):
        p = Nhom((s * 0.62, 1.55, 1.3), (0, 0, s * 0.35), 0.62, g); p.box(0.5, 0.42, 0.3, c, r=0.1)
        if s > 0: [p.box(0.24, 0.05, 0.08, "#d8cdb9", (-0.34, y, 0), r=0.015, metal=0.6, rough=0.3) for y in (0.1, -0.1)]
        else: [p.box(0.02, 0.07, 0.1, INK, (0.25, y, 0), r=0.008) for y in (0.1, -0.1)]
        p.line([(s * 0.25, 0, 0), (s * 0.55, -0.1, 0), (s * 0.7, -0.55, -0.1), (s * 1.1, -0.9, -0.2)], 0.045, INK, smooth=True)
@tranh(CON)
def c_goc(g): capy(g, tay=((0.34, 1.02, 1.05), (-0.34, 1.02, 1.05)), mat="mo")
