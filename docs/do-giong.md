# Đo máy chấm giọng

Máy chấm phải phân biệt được đọc đúng với đọc sai thì mới được hiện điểm. Dưới đây là số đo, cách đo lại, và chỗ chưa đo.

**Cách chấm:** mô hình nghe ra xác suất từng âm (`bobboyms/wav2vec2-base-en-phoneme-ctc-41h`, giấy phép Apache 2.0, bản nén 122 MB). `src/lib/pronounce.ts` so khả năng "đúng câu mẫu" với "câu mẫu bị thay hoặc bỏ một âm". Âm nào thắng dưới 1% thì báo chưa rõ. Cả hai việc chạy trong trình duyệt, tiếng không rời khỏi máy.

## Kết quả ngày 30/12/2026

| Đo trên | Đọc sai, máy bắt được | Đọc đúng, máy báo nhầm |
|---|---|---|
| Người học thật, từng âm (500 câu, có người chấm từng âm) | 78% âm | 16% âm |
| Người bản xứ (160 câu) | không có câu sai | 1,0% âm; 2,9% từ |
| Cặp câu chỉ khác một âm, giọng máy đọc (72 lượt) | 85% | 0 trên 286 từ |

Hai con số nữa quyết định việc có chấm điểm hay không:

- Đọc đúng câu mẫu thì được nhận 97% ở người học, 100% ở người bản xứ.
- Đọc sang câu khác thì bị nhận nhầm 1,4% ở người học, 0% ở người bản xứ. Không nhận ra câu thì trang nói thẳng và không cho điểm.

Xác suất xếp một âm đúng cao hơn một âm sai (AUC) là 0,89; đoán bừa là 0,5.

Điểm trên trang có đi theo điểm người chấm:

| Người chấm cho | 9–10 | 7–8 | 5–6 | 0–4 | Người bản xứ |
|---|---|---|---|---|---|
| Điểm giữa máy cho | 80 | 65 | 45 | 40 | 100 |

## Chỗ máy hay lầm

- Âm cuối dính vào phụ âm khác, nhất là đuôi -ed: "walked home" đọc thành "walk home" thường lọt.
- "th" đọc thành "t" ở đầu từ có lúc lọt.
- Máy so với giọng Mỹ. Giọng Anh, Úc có thể bị báo nhầm.

## Chưa đo

- **Giọng người Việt.** Bộ có người chấm là người nói tiếng Trung. Chưa tìm được bộ mở nào của người Việt có người chấm từng âm.
- Tác giả mô hình không ghi rõ dữ liệu đã dùng để dạy, nên có thể nó đã nghe qua vài câu trong bộ bản xứ.
- Micro kém, phòng ồn.

Vì vậy trang luôn ghi "khoảng" và "do máy ước tính", và điểm này không làm đổi trình độ của người học.

## Đo lại

```bash
export KHO_DIR=C:/duong-dan/kho KOKORO_DIR=C:/thu-muc/co-kokoro-js
npm run cai-giong                          # tải mô hình, một lần
node scripts/do-giong.ts cap               # các cặp câu khác một âm, vài phút

# Giọng người thật: tải hai tệp ghi trong scripts/do-giong.py vào một thư mục rồi chạy
uv run scripts/do-giong.py <thư mục>
node scripts/do-giong.ts <thư mục>         # thêm số câu ở cuối để đo nhanh
```

Đổi mô hình hoặc đổi `LIMITS` trong `src/lib/pronounce.ts` thì đo lại và sửa bảng trên.
