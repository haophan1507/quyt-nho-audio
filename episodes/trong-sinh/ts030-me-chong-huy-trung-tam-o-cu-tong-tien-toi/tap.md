# ts030: Mẹ chồng lén hủy trung tâm ở cữ mẹ tôi đặt rồi ép tôi sinh thường đến chết; tôi trọng sinh về đúng ngày bà đi hủy, đặt cược xem bà có tham tiền của con trai không

- **Truyện nguồn**: ts030, stories/trong-sinh/ts030-me-chong-huy-trung-tam-o-cu-tong-tien-toi.md
- **Bước hiện tại**: 5 (giọng đọc)
- **Cập nhật**: 2026-11-23

## Quyết định

| Mục | Giá trị |
|---|---|
| Thể loại | ts (trọng sinh, vả mặt, công lý, gia đình) |
| Điểm: hook / twist / độ dài / dễ nghe / hợp gu (≥ 15/25) | 5 / 4 / 4 / 4 / 4 = 21/25 |
| Hook cả truyện (một câu) | "Tôi vừa mở mắt đã nghe điện thoại của trung tâm ở cữ gọi đến: Chị Mộng Vân, mẹ chồng chị đang đứng ở quầy, xin hủy hợp đồng chị đã đặt. Kiếp trước, chính cú hủy này là bước đầu tiên đưa tôi lên bàn sinh rồi không xuống nữa." |
| Tiêu đề YouTube: 5 phương án + điểm, phương án chọn | 5 phương án ở outline.md: A (trọng sinh, cụ thể), B (nghịch lý), C (lật kèo), D (con số), E (thái độ); chọn phương án A (19/20); episode.json dùng bản A |
| Nhân vật: tên → cách gọi cố định | Ngôn Mộng Vân (tôi), Bao Hâm, Bao Mẫn Yên, Bao Trinh Nguyệt, Sầm Vĩ Trí, bác sĩ Chu, luật sư Tống Nhược; chi tiết outline.md |
| Bối cảnh | Hiện đại, thành phố hiện đại Trung Quốc, tiền tệ |
| Độ dài: số chương, phút; cách đủ độ dài | 8 chương, ~5.663 chữ ≈ 31 phút; thêm vòng bệnh viện và luật sư (xem outline.md) |
| Chia phần TikTok | 3 phần: ch.1–2, ch.3–4, ch.5 (~62% chữ, dừng ở cú treo); chi tiết outline.md |
| Giọng: dịch vụ, model, giọng, tốc độ (nguồn chính: `voice` trong `episode.json`) | gợi ý: GenMax, minimax speech-2.8-hd, voice d99082f8, tốc độ 1.2 |
| Footage: chủ đề, nguồn, tag | gợi ý: luxury hoặc scene hoặc craft |
| Ảnh bìa: chữ (3–4 dòng), ảnh nhân vật (link nguồn), phương án A/B | chữ: `thumbText` trong episode.json; ảnh: chưa có |
| Teaser TikTok 60–90 giây | chưa chốt |

## Tiến độ

- [x] 1. Chọn truyện
- [x] 2. Dàn ý: `outline.md`
- [x] 3. Viết chương: `script/chNN.tts.txt`
- [x] 4. Soát TTS: báo cáo `normalize-vi.mjs` sạch
- [x] 5. Giọng: `audio/chNN.mp3`
- [ ] 6. Footage: `public/footage/<tag>/`
- [ ] 7. Render: `out/`

## Nhật ký

- 2026-11-23: mở tập.
- 2026-11-23: hoàn thiện kịch bản bước 1-4: 10 chương chuẩn 700-1.100 từ, normalize sạch không lỗi số hay ngoặc, sẵn sàng gen giọng bước 5.
- 2026-11-23: viết lại toàn bộ 8 chương (bỏ ch.9–10, thêm vòng bệnh viện và luật sư), normalize sạch, cập nhật outline, episode.json.
- 2026-11-27: viết lại mở đầu ch.1 theo chuẩn mới (văn án, câu tên kênh, cảnh hành động); chưa duyệt, chưa nghe thử.
- 2026-11-27: viết bù độ dài cho đủ 25 phút (thêm đoạn trong các chương ngắn); chưa duyệt, chưa nghe thử.
- 2026-11-27: soát phần viết bù (dời đoạn chèn sai chỗ, bỏ đoạn trùng, câu thừa); chưa nghe thử.
- 2026-11-30: 4B `soat-doc` + đọc lướt hết các chương, sửa: ch01 "sinh ở nhà" mâu thuẫn phòng sinh; ch03 dời đoạn chèn sai cảnh (nhân viên trung tâm ở nhà), mẹ chồng đi theo; ch05 mẹ chồng đã đi khám cùng; ch06 luật sư Tống đổi giới, bỏ đoạn hỏi vay bố; ch07 bỏ lần Trinh Nguyệt đến thứ hai; ch08 cân nặng bé, sắp lại thứ tự ngày sinh và xuất viện. Đã gen ch01–06 trước khi soát, cả sáu chương gen lại. 4A sạch. Độ dài chưa xử lý.
- 2026-11-30: tốc độ thật đo trên mp3 ~320 chữ/phút ở 1,2, nên viết thêm cho đủ ~25 phút: viết thêm cảnh thật vào các chương, lên 7.958 chữ; đổi "sofa" thành "sô pha"; tách một câu dài ở ch06. 4A sạch.
- 2026-11-30: gen giọng đủ mọi chương (minimax speech-2.8-hd, speed 1, tempo 1,2), dry-run khớp chữ hiện tại; chưa nghe thử chương 1.
- 2026-11-30: đã nghe thử chương 1, duyệt giọng.
