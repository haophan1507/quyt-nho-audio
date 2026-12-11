# tc033: Chơi mật thất cùng bạn trai, học muội trà xanh níu tay áo anh; anh đẩy cô ra, ôm tay tôi như cô vợ nhỏ: 'Vợ ơi, trà xanh, sợ quá'

<!-- Mẫu hồ sơ tập. Chép thành episodes/<thể-loại>/<mã>-slug/tap.md khi mở tập mới.
     Ô trống = chưa quyết. Ghi "gợi ý: ..." khi đã đề xuất nhưng chưa chốt. -->

- **Truyện nguồn**: tc033, stories/tinh-cam/tc033-mat-that-ban-trai-xu-tra-xanh-hoc-muoi-ban-trai-sach-se.md
- **Bước hiện tại**: xong 7, đã đăng YouTube, TikTok chưa render
- **Cập nhật**: 2026-11-21

## Quyết định

| Mục | Giá trị |
|---|---|
| Thể loại | `tc`: tình cảm yêu đương, hài, trà xanh học muội, vạch mặt hai đời, bố mẹ bạn trai; bối cảnh Hải Thành hiện đại |
| Điểm: hook / twist / độ dài / dễ nghe / hợp gu (≥ 15/25) | 5 / 4 / 5 / 4 / 4 = 22/25 (chấm lại sau khi đọc toàn văn; thêm twist Hạo là người bình luận đầu tiên, camera mật thất) |
| Hook cả truyện (một câu) | Học muội trà xanh níu tay áo bạn trai tôi, anh đẩy cô ta ra rồi ôm tay tôi như cô vợ nhỏ: Vợ ơi, trà xanh, sợ quá. |
| Tiêu đề YouTube: 5 phương án + điểm, phương án chọn | Chốt 2026-12-10: "Trà xanh xô tôi ngã trong phòng ma, đêm đó cả mạng chửi tôi là tiểu tam". Trước đó: Xem `outline.md`; chọn A (19/20); giữ A, B, C để A/B. `episode.json` title = A |
| Nhân vật: tên → cách gọi cố định | Quản Nhạn: tôi; Vưu Hạo: Hạo, anh; Đỗ Tuyết Tuyết: Tuyết Tuyết, cô ta; ông Vưu (Vưu Chấn); bà Trần (Trần Mạn); Thái Dũng |
| Bối cảnh | Hải Thành hiện đại: trường đại học, tiệm mật thất, quán nướng, quán trà, khách sạn nhà tôi; tiền là tệ |
| Độ dài: số chương, phút; cách đủ độ dài | 10 chương, ~9.180 chữ, ~51 phút; giữ trọn mạch nguồn, viết dày cảnh, thêm camera mật thất và twist "Ngày Nào Cũng Điểm Danh" |
| Chia phần TikTok | Chuẩn 2026-12-03, đăng trọn truyện, 2 phần: ch.1–5 (4.691 chữ), ch.6–10 (4.461 chữ); chi tiết outline.md |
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
- 2026-11-21: sinh sẵn kịch bản bước 1–4 theo `references/kich-ban-hang-loat.md`; 10 chương, ~9.180 chữ, ~51 phút; dàn ý và chương chưa duyệt.
- 2026-11-21: chia lại TikTok theo chuẩn 3 phần (50–60% truyện): ch.1–2, ch.3, ch.4–5; điểm dừng chọn theo tỉ lệ chữ, cần duyệt theo độ tò mò.
- 2026-11-27: viết lại mở đầu ch.1 theo chuẩn mới (văn án, câu tên kênh, cảnh hành động); chưa duyệt, chưa nghe thử.
- 2026-11-30: 4B `soat-doc` + đọc lướt hết các chương, sửa: ch01 câu cụt; ch07 rõ chủ ngữ "mẹ anh bày ván cờ"; ch10 làm nhẹ cảnh đánh người, sửa chi tiết bánh sinh nhật sau nhiều ngày. 4A sạch. Độ dài chưa xử lý.
- 2026-11-30: gen giọng đủ mọi chương (minimax speech-2.8-hd, speed 1, tempo 1,2), dry-run khớp chữ hiện tại; chưa nghe thử chương 1.
- 2026-11-30: đã nghe thử chương 1, duyệt giọng.
- 2026-12-10: đổi tiêu đề: Trà xanh níu tay áo bạn trai tôi, anh hất ra rồi kéo tôi: Vợ ơi, có trà xanh → Trà xanh xô tôi ngã trong phòng ma, đêm đó cả mạng chửi tôi là tiểu tam (theo số liệu kênh)
- 2026-12-10: áp dụng review mức Cao: văn án ch01 theo tiêu đề mới, bỏ đọc lý lịch; ch05 thêm cú treo báo trước bà Trần; ch06 câu mở tự đứng cho phần 2; làm nhẹ motif: ch04 bỏ ghì miệng, bóp cằm, "người rách nát"; ch08–ch10 "chất cấm" thay "ma túy", bỏ "hít", bỏ "ổ buôn thuốc"; ch10 phó tổng thành người tình đồng mưu, bỏ cảnh đẩy vào phòng; chia TikTok 2 phần (ch.1–5, ch.6–10). Chữ 9.062 thành 9.152. Cần gen lại giọng ch01, ch04, ch05, ch06, ch08, ch09, ch10.
- 2026-12-11: ảnh bìa do người dùng tự tải (Pinterest), lưu raw/tc033.*, chuẩn hóa vào public/tc033/thumb-bg.jpg; đã render out/thumb.png
- 2026-12-11: đã đăng YouTube; TikTok chưa render (đã có bìa phần). Xóa `out/youtube.mp4` khỏi máy.
