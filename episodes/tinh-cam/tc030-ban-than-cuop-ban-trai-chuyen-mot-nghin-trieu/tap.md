# tc030: Bạn thân thích cướp bạn trai tôi, mỗi lần cô ta cướp được là có người bí mật chuyển cho tôi một nghìn vạn; cô ta chuyển sang cướp cả con trai tổng giám đốc

<!-- Mẫu hồ sơ tập. Chép thành episodes/<thể-loại>/<mã>-slug/tap.md khi mở tập mới.
     Ô trống = chưa quyết. Ghi "gợi ý: ..." khi đã đề xuất nhưng chưa chốt. -->

- **Truyện nguồn**: tc030, stories/tinh-cam/tc030-ban-than-cuop-ban-trai-chuyen-mot-nghin-trieu.md
- **Bước hiện tại**: xong 7, đã đăng YouTube, TikTok chưa render
- **Cập nhật**: 2026-11-21

## Quyết định

| Mục | Giá trị |
|---|---|
| Thể loại | Trà xanh cướp bạn trai, bí mật nhà giàu, vả mặt (hài) |
| Điểm: hook / twist / độ dài / dễ nghe / hợp gu (≥ 15/25) | 5 / 4 / 5 / 5 / 5 = 24/25 |
| Hook cả truyện (một câu) | Bạn thân tôi cướp bạn trai tôi ba lần, lần nào tôi cũng tha thứ, vì mỗi lần có người lạ chuyển cho tôi mười triệu tệ |
| Tiêu đề YouTube: 5 phương án + điểm, phương án chọn | A/B/D trong outline.md; chọn A: Bạn thân cướp bạn trai tôi ba lần, lần nào tôi cũng nhận mười triệu tệ (20/20) |
| Nhân vật: tên → cách gọi cố định | tôi = Cung Tuyết Nghi; Hạng Dật; Thái Mịch (Mịch); Bao Triết; chị Tú (Khuất Tú); ông Hạng (Hạng Quốc Khang); luật sư Thân |
| Bối cảnh | Tế Nam hiện đại, đại học, tập đoàn Hạng thị, quỹ Ngân Quang |
| Độ dài: số chương, phút; cách đủ độ dài | 8 chương, ~7.980 chữ, ~27,5 phút (290 chữ/phút, đếm 2026-12-10); thêm vòng bữa pháp, điều kiện đầu tư, bóc phốt diễn đàn, quỹ Thanh Tâm giải thích nguồn tiền |
| Chia phần TikTok | 2 phần theo chuẩn 2026-12-03 (đăng trọn truyện): ch.1–4, ch.5–8; chi tiết outline.md |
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
- 2026-11-21: sinh sẵn kịch bản bước 1–4 theo `references/kich-ban-hang-loat.md`; 8 chương, ~6.850 chữ, ~38 phút; dàn ý và chương chưa duyệt.
- 2026-11-21: chia lại TikTok theo chuẩn 3 phần (50–60% truyện): ch.1, ch.2–3, ch.4–5; điểm dừng chọn theo tỉ lệ chữ, cần duyệt theo độ tò mò.
- 2026-11-27: viết lại mở đầu ch.1 theo chuẩn mới (văn án, câu tên kênh, cảnh hành động); chưa duyệt, chưa nghe thử.
- 2026-11-27: viết bù độ dài cho đủ 25 phút (thêm đoạn trong các chương ngắn); chưa duyệt, chưa nghe thử.
- 2026-11-27: soát phần viết bù (dời đoạn chèn sai chỗ, bỏ đoạn trùng, câu thừa); chưa nghe thử.
- 2026-11-30: 4B `soat-doc` + đọc lướt hết các chương, sửa: ch03 câu rối nghĩa; ch05 đoạn cuối mâu thuẫn ch04 (đã biết người chuyển tiền); ch07 "trên bàn" thành "trong văn phòng". Đã gen ch01–06 trước khi soát, ch03 và ch05 gen lại. 4A sạch. Độ dài chưa xử lý.
- 2026-11-30: tốc độ thật đo trên mp3 ~320 chữ/phút ở 1,2, nên viết thêm cho đủ ~25 phút: viết thêm cảnh thật vào cả 8 chương, lên 8.001 chữ, mọi chương 925 chữ trở lên. 4A sạch.
- 2026-11-30: gen giọng đủ mọi chương (minimax speech-2.8-hd, speed 1, tempo 1,2), dry-run khớp chữ hiện tại; chưa nghe thử chương 1.
- 2026-11-30: đã nghe thử chương 1, duyệt giọng.
- 2026-12-10: áp dụng review mức Cao: bỏ motif tự tử/tự hại (ch.1, ch.3 Mịch quỳ tự tát thay vì dọa chết, ch.7–8 bỏ dọa nhảy cửa sổ), sửa logic (ch.4 gửi hồ sơ kèm ảnh, ch.6 ông Hạng nhận ra qua ảnh và con dấu Ngân Quang, ch.7 bằng chứng là tin nhắn nói xấu, bạn thân từ năm tám tuổi, ch.4 sớm ba năm), cắt gọn hồi tưởng ch.3, câu mở ch.5 tự đứng cho phần 2; chia TikTok 2 phần (ch.1–4, ch.5–8); out/chapters.txt là mốc cũ, cần build-audio lại sau khi gen giọng
- 2026-12-11: ảnh bìa do người dùng tự tải (Pinterest), lưu raw/tc030.*, chuẩn hóa vào public/tc030/thumb-bg.jpg (làm mờ chữ Trung trên tòa nhà); đã render out/thumb.png
- 2026-12-11: đã đăng YouTube; TikTok chưa render (đã có bìa phần). Xóa `out/youtube.mp4` khỏi máy.
