// Từ vựng theo chủ đề. Mỗi dòng: từ|loại từ|nghĩa|số hình ARASAAC|trình độ|câu ví dụ|bản dịch. Xem khuôn ở khuon.ts.
import { giaDinh, camXuc, coThe, sucKhoe } from "./con-nguoi.ts";
import { hangNgay, nhaCua, quanAo } from "./doi-song.ts";
import { monAn, rauQua, nauAn } from "./an-uong.ts";
import { vatNuoi, thuHoang, cayCo, thoiTiet } from "./thien-nhien.ts";
import { duLich, giaoThong, thanhPho } from "./di-lai.ts";
import { ngheNghiep, vanPhong, muaSam } from "./cong-viec.ts";
import { truongHoc } from "./hoc-tap.ts";
import { theThao, amNhac, phimAnh, soThich } from "./giai-tri.ts";
import { congNghe, khoaHoc, moiTruong } from "./khoa-hoc.ts";
import { xaHoi, vanHoa, truyenCo } from "./xa-hoi.ts";
import { moTa, hanhDong } from "./ngon-ngu.ts";
import { tuyenDung, phongNhanSu, hopHanh, taiChinh, hopDong, banHang, sanXuat, batDongSan, congTac, suKien, thongBao, tuChiMucDo } from "./toeic.ts";
import { nghienCuu, lapLuan, soLieu, khoaHocTuNhien, conNguoiVaXaHoi, dongTuHocThuat } from "./hoc-thuat.ts";

export const wordSets = [
  giaDinh, camXuc, coThe, sucKhoe, hangNgay, nhaCua, quanAo, monAn, rauQua, nauAn, vatNuoi, thuHoang, cayCo, thoiTiet, duLich, giaoThong, thanhPho, ngheNghiep, vanPhong, muaSam, truongHoc, theThao, amNhac, phimAnh, soThich, congNghe, khoaHoc, moiTruong, xaHoi, vanHoa, truyenCo, moTa, hanhDong,
  tuyenDung, phongNhanSu, hopHanh, taiChinh, hopDong, banHang, sanXuat, batDongSan, congTac, suKien, thongBao, tuChiMucDo,
  nghienCuu, lapLuan, soLieu, khoaHocTuNhien, conNguoiVaXaHoi, dongTuHocThuat,
];
