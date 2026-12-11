# tc032: Bạch nguyệt quang hỏi chồng tôi giữa đám đông: 'Anh ly hôn rồi yêu em nhé?' Anh đồng ý không do dự; hôm ký đơn anh nói: 'Cô ấy không nỡ rời tôi đâu'

<!-- Mẫu hồ sơ tập. Chép thành episodes/<thể-loại>/<mã>-slug/tap.md khi mở tập mới.
     Ô trống = chưa quyết. Ghi "gợi ý: ..." khi đã đề xuất nhưng chưa chốt. -->

- **Truyện nguồn**: tc032, stories/tinh-cam/tc032-chong-dong-y-ly-hon-de-yeu-bach-nguyet-quang-30-ngay.md
- **Bước hiện tại**: xong 7, đã đăng YouTube, TikTok chưa render
- **Cập nhật**: 2026-11-21

## Quyết định

| Mục | Giá trị |
|---|---|
| Thể loại | `tc`: hôn nhân, chồng ly hôn "tạm thời" để yêu bạch nguyệt quang, nam phụ ấm áp, ngược nam |
| Điểm: hook / twist / độ dài / dễ nghe / hợp gu (≥ 15/25) | 5 / 4 / 4 / 5 / 5 = 23/25 (twist 4: thêm cú lộ bản chất Mộng Điệp: thai hơn mười hai tuần, ba triệu tệ, bãi đỗ xe) |
| Hook cả truyện (một câu) | Giữa tiệc sinh nhật, bạch nguyệt quang hỏi chồng tôi: "Anh ly hôn rồi yêu em nhé?" Anh đồng ý không do dự; hôm ký đơn anh còn nói: "Cô ấy không nỡ rời tôi đâu", không biết ba mươi ngày sau người mất ngủ sẽ là anh ta. |
| Tiêu đề YouTube: 5 phương án + điểm, phương án chọn | Chốt 2026-12-10: "Bạch nguyệt quang xin mượn chồng tôi, tối đó anh gật đầu ly hôn trước 20 người". Trước đó: A 20, B 18, C 17, D 16, E 15 (chi tiết ở `outline.md`). Chọn A; A/B: A, B, C. Chưa duyệt |
| Nhân vật: tên → cách gọi cố định | Điền Cẩm Tú (tôi); Trang Lãng ("Lãng", ngôi ba "cậu ấy"); Đái Triết ("Triết", "anh ta"); Lý Mộng Điệp ("Mộng Điệp", "cô ta"); Thái Ngạn ("Ngạn", gọi chị dâu). Bản nguồn: Mẫn Khê, Tần Trạm, Diệp Tân, Chu Viên |
| Bối cảnh | Vũ Hán hiện đại (quán rượu ven sông, căn hộ học khu, trường đại học, bãi đỗ xe công ty), có nhắc Pháp; tiền là tệ |
| Độ dài: số chương, phút; cách đủ độ dài | 11 chương, ~9.800 chữ ≈ 54 phút (ở tốc độ giọng 1,2 ngắn hơn). Giữ đủ mạch nguồn, viết dày cảnh; thêm vòng tin nhắn "cho mượn chồng", cú lộ bản chất Mộng Điệp (thai, ba triệu, bãi đỗ xe) và Ngạn hóng hớt; chi tiết ở `outline.md` |
| Chia phần TikTok | 2 phần theo chuẩn 2026-12-03: ch.1–6, ch.7–11; chi tiết outline.md |
| Giọng: dịch vụ, model, giọng, tốc độ (nguồn chính: `voice` trong `episode.json`) | |
| Footage: chủ đề, nguồn, tag | |
| Ảnh bìa: chữ (3–4 dòng), ảnh nhân vật (link nguồn), phương án A/B | |
| Teaser TikTok 60–90 giây | |

## Tiến độ

- [x] 1. Chọn truyện
- [x] 2. Dàn ý: `outline.md`
- [x] 3. Viết chương: `script/chNN.tts.txt`
- [x] 4. Soát TTS: báo cáo `normalize-vi.mjs` sạch
- [x] 5. Giọng: `audio/chNN.mp3`
- [ ] 6. Footage: `public/footage/<tag>/`
- [ ] 7. Render: `out/`

## Nhật ký

- 2026-11-21: mở tập.
- 2026-11-21: sinh sẵn kịch bản bước 1–4 theo `references/kich-ban-hang-loat.md`; 11 chương, ~9.800 chữ, ~54 phút; dàn ý và chương chưa duyệt.
- 2026-11-21: chia lại TikTok theo chuẩn 3 phần (50–60% truyện): ch.1–2, ch.3–4, ch.5–6; điểm dừng chọn theo tỉ lệ chữ, cần duyệt theo độ tò mò.
- 2026-11-27: viết lại mở đầu ch.1 theo chuẩn mới (văn án, câu tên kênh, cảnh hành động); chưa duyệt, chưa nghe thử.
- 2026-11-30: 4B `soat-doc` + đọc lướt hết các chương, sửa: ch01 "sông Vũ Hán"; ch04 "khu học khu"; ch10 viết lại phép tính tuổi thai và câu "không gọi chị nữa" mâu thuẫn. 4A sạch. Độ dài chưa xử lý.
- 2026-11-30: gen giọng đủ mọi chương (minimax speech-2.8-hd, speed 1, tempo 1,2), dry-run khớp chữ hiện tại; chưa nghe thử chương 1.
- 2026-11-30: đã nghe thử chương 1, duyệt giọng.
- 2026-12-10: đổi tiêu đề: Bạch nguyệt quang hỏi: Ly hôn rồi yêu em nhé? Chồng tôi đồng ý không do dự → Bạch nguyệt quang xin mượn chồng tôi, tối đó anh gật đầu ly hôn trước 20 người (theo số liệu kênh)
- 2026-12-10: áp dụng review mức Cao: ch01 viết lại văn án (tin nhắn xin mượn chồng, hai mươi người), sửa đoạn cuối cho khỏi lặp, Mộng Điệp xưng em; ch06 thêm cú treo cuối phần 1; ch07 thêm câu mở tự đứng cho phần 2; chia TikTok 2 phần (ch.1–6, ch.7–11; 9963 chữ ≈ 34.4 phút ở 290 chữ/phút)
- 2026-12-11: ảnh bìa do người dùng tự tải (Pinterest), lưu raw/tc032.*, chuẩn hóa vào public/tc032/thumb-bg.jpg (làm mờ biển tên quán góc phải); đã render out/thumb.png
- 2026-12-11: đã đăng YouTube; TikTok chưa render (đã có bìa phần). Xóa `out/youtube.mp4` khỏi máy.
