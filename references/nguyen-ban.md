# Nguyên bản: tránh bị tắt kiếm tiền vì "nội dung chung chung hoặc lặp lại" (bước 2 và 4)

Nguồn: kinh nghiệm của một đơn vị quản lý nội dung (CMS) được YouTube chứng nhận, tổng hợp 2026-12-02. Đây là ước đoán của người ngoài về cách YouTube chấm, **chưa phải chính sách chính thức**; xem chính sách hiện tại của YouTube trước khi dựa vào các con số.

## 1. Điều cần nhớ

- YouTube không cấm AI hay giọng đọc AI. Cái bị phạt là **thiếu giá trị sáng tạo riêng**.
- Đổi nhân vật, tên, hình, giọng mà **cốt truyện, ý tưởng và cách triển khai vẫn bám bản gốc** thì vẫn bị coi là thiếu nguyên bản. Đổi vẻ ngoài không chứng minh được sáng tạo.
- Ngưỡng tham khảo: phần sáng tạo riêng ≥ 70%, phần giống ý tưởng nguồn < 40%.
- Hệ thống xét chủ đề chính của kênh, video nhiều lượt xem nhất, video mới đăng, video chiếm nhiều thời gian xem, tiêu đề, hình thu nhỏ, mô tả. Một video yếu nhưng nhiều lượt xem vẫn kéo cả kênh xuống.

## 2. Bảy dấu hiệu bị đánh giá là chung chung hoặc lặp lại

1. Sản xuất hàng loạt theo cùng một khuôn, thiếu khác biệt giữa các tập.
2. Chỉ đổi tiêu đề, hình hoặc chuyển ngữ từ kịch bản gốc bằng AI, không biên tập, không diễn đạt riêng.
3. Giọng AI và hình AI nhưng không có đóng góp sáng tạo của người, chỉ chạy theo câu lệnh có sẵn.
4. Tổng hợp, đọc lại thông tin từ Internet mà không có phân tích hay góc nhìn riêng.
5. Dùng ý tưởng, hình, kịch bản của người khác rồi nhờ AI tạo lại, cốt truyện giữ nguyên.
6. Trình chiếu hình, chữ chạy, nhạc nền hoặc giọng tự động mà không mang lại giá trị đáng kể.
7. Video tự quay không có nội dung chia sẻ (quay chạy xe vòng vòng, để máy quay cố định cho đủ giờ xem).

Với kênh này, dấu hiệu 1, 2, 5, 6 là rủi ro thật: truyện nguồn là bản dịch hoặc khung tiếng Việt kèm nguyên văn, footage là cảnh nền, hình chỉ giữ mắt. Vì vậy toàn bộ giá trị phải nằm ở **truyện và cách kể**.

## 3. Bảng đổi bắt buộc (bước 2)

Mỗi `outline.md` có một mục **"Khác nguồn ở đâu"**, gồm bốn dòng. Thiếu một dòng hoặc ghi chung chung thì chưa qua bước 2.

| Dòng | Ghi gì |
|---|---|
| Cảnh mới | Liệt kê các cảnh không có trong nguồn (chương nào, nội dung một câu). Tối thiểu 3 cảnh. |
| Twist hoặc kết mới | Điểm ngoặt hoặc cái kết khác nguồn: nguồn thế nào, tập này thế nào. |
| Động cơ hoặc bối cảnh | Ít nhất một thay đổi về lý do hành động của nhân vật, hoặc về bối cảnh, nghề nghiệp, quan hệ, khiến chuỗi sự kiện đổi theo, không chỉ đổi tên. |
| Góc kể riêng | Cái nhìn, nỗi niềm hoặc chi tiết đời sống riêng của người kể mà nguồn không có (một đồ vật lặp lại, một nhận xét, một lựa chọn đạo lý). |

Kèm một dòng **ước lượng phần giống nguồn** theo số chương hoặc số cảnh (ví dụ "5/11 chương còn giữ khung nguồn, đã đổi cách triển khai"). Mục tiêu dưới 40%. Từ 40% trở lên thì thêm cảnh hoặc đổi tuyến trước khi viết chương.

Cách làm: theo `truyen.md` mục 3, đưa cho LLM **khung và bảng tên, không đưa văn bản gốc**, để ra truyện mới chứ không phải bản dịch.

## 4. Soát khi viết xong (bước 4)

Sau khi đọc lướt các chương, trả lời được cả năm câu, ghi vào nhật ký `tap.md`:

1. Đối chiếu `outline.md` mục "Khác nguồn ở đâu": các cảnh mới, twist và góc kể riêng đã nằm trong chương thật chưa, không chỉ trên dàn ý?
2. Có đoạn nào còn là bản dịch gần nguyên văn nguồn, chỉ đổi tên? (Chép một câu trùng nhịp với nguồn ra xem.)
3. Mỗi chương có ít nhất một chi tiết cụ thể mà tập khác của kênh không dùng (đồ vật, con số, câu thoại, địa điểm)?
4. Mở đầu, cách vả mặt và cách kết có giống hai tập gần nhất không? Chạy `node scripts/names.mjs` và đọc câu đầu, câu cuối chương để so.
5. Một người nghe xong có kể lại được **điều riêng của tập này** trong một câu không?

## 5. Giữ kênh sạch ở mức cả kênh

- Đổi khuôn giữa các tập: kiểu mở, kiểu phản diện, kiểu kết, thể loại phụ (`truyen.md` mục 4 liệt kê các kiểu cảnh), không chạy cùng một công thức đều đặn.
- Đăng chậm mà chắc hơn đăng nhiều mà giống nhau. Tập không qua bảng đổi thì để lại, không đăng cho đủ lịch.
- Video nhiều lượt xem hoặc nhiều thời gian xem mà thuộc dạng yếu: sửa hoặc gỡ trước khi bị quét.
- Khi cần kháng nghị: giữ sẵn `outline.md` (bảng "Khác nguồn ở đâu"), bản nháp và nhật ký trong `tap.md` làm bằng chứng quy trình và đóng góp sáng tạo.
- Nếu bị tắt: kháng nghị bị bác thì gỡ video kém chất lượng, làm lại tập mới, chờ đủ điều kiện đăng ký lại (khoảng 90 ngày theo bài nguồn). Không tạo kênh mới để né: có thể bị báo "kênh liên quan" hoặc bị chấm dứt tài khoản.
