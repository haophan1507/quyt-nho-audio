# Nguyên bản: tránh giống nhau giữa các tập và giữa kênh với kênh khác (bước 2 và 4)

Nguồn: kinh nghiệm của một đơn vị quản lý nội dung (CMS) được YouTube chứng nhận, tổng hợp 2026-12-02. Đây là ước đoán của người ngoài về cách YouTube chấm, **chưa phải chính sách chính thức**; xem chính sách hiện tại của YouTube khi cần chắc chắn.

## 1. Điều cần nhớ

- YouTube không cấm AI hay giọng đọc AI. Cái bị phạt là nội dung **chung chung hoặc lặp lại**: nhìn ra ngoài thì giống hàng loạt video khác.
- Bám sát truyện nguồn (bản dịch sát, khung tiếng Việt kèm nguyên văn) **không phải vấn đề**. Vấn đề là **mức giống nhau** ở hai phía:
  - **Trong kênh:** các tập cùng một khuôn (cùng kiểu mở, cùng kiểu phản diện, cùng kiểu kết, cùng nhịp).
  - **Với kênh truyện audio khác:** cùng truyện, cùng cách dựng, cùng hook, cùng tiêu đề, cùng hình, cùng giọng đọc, nên nghe và nhìn như một bản chép.
- Không có con số cố định để canh. Nguyên tắc chung: mỗi tập phải có điểm riêng nhìn thấy và nghe thấy được; phần giống tập khác hoặc kênh khác càng ít càng tốt.
- Hệ thống xét chủ đề chính của kênh, video nhiều lượt xem nhất, video mới đăng, video chiếm nhiều thời gian xem, tiêu đề, hình thu nhỏ, mô tả. Một video yếu nhưng nhiều lượt xem vẫn kéo cả kênh xuống.

## 2. Bảy dấu hiệu bị đánh giá là chung chung hoặc lặp lại

1. Sản xuất hàng loạt theo cùng một khuôn, thiếu khác biệt giữa các tập.
2. Chỉ đổi tiêu đề, hình hoặc chuyển ngữ từ kịch bản gốc bằng AI, không biên tập, không diễn đạt riêng.
3. Giọng AI và hình AI nhưng không có đóng góp sáng tạo của người, chỉ chạy theo câu lệnh có sẵn.
4. Tổng hợp, đọc lại thông tin từ Internet mà không có phân tích hay góc nhìn riêng.
5. Dùng ý tưởng, hình, kịch bản của người khác rồi nhờ AI tạo lại, giống bản đã có.
6. Trình chiếu hình, chữ chạy, nhạc nền hoặc giọng tự động mà không mang lại giá trị đáng kể.
7. Video tự quay không có nội dung chia sẻ (quay chạy xe vòng vòng, để máy quay cố định cho đủ giờ xem).

Với kênh này, dấu hiệu 1, 2, 5, 6 là rủi ro thật: nhiều tập cùng khuôn, nhiều kênh khác cũng kể lại những truyện tương tự, footage là cảnh nền, hình chỉ giữ mắt. Vì vậy sự khác biệt phải nằm ở **cách chọn truyện, cách mở, cách kể và cách kết**, cả so với tập khác của kênh lẫn so với bản của kênh khác.

## 3. Bảng khác biệt gợi ý (bước 2)

Gợi ý, không bắt buộc: mỗi `outline.md` có thể có một mục **"Điểm riêng của tập"**, ghi ngắn gọn bốn ý dưới đây. Mục đích là nhắc mình tập này khác gì, không phải điền cho đủ.

| Dòng | Ghi gì |
|---|---|
| So với các tập gần nhất của kênh | Kiểu mở, kiểu phản diện, kiểu kết, nhịp, thể loại phụ khác hai tập gần nhất ở chỗ nào (đối chiếu bằng `node scripts/names.mjs` và câu đầu, câu cuối chương). |
| So với kênh khác | Tìm tên truyện hoặc cốt truyện trên YouTube và TikTok: đã có kênh nào kể chưa; nếu có, hook, thứ tự tiết lộ, kết, tiêu đề và bìa của tập này khác họ ở chỗ nào. Không có kênh nào kể thì ghi "chưa thấy". |
| Cảnh, twist hoặc kết riêng | Cảnh thêm, điểm ngoặt hoặc cái kết khác cách kể phổ biến (nếu có thay đổi). Giữ nguyên cốt truyện vẫn được, miễn dòng trên và dòng dưới đã đủ khác. |
| Góc kể riêng | Cái nhìn, nỗi niềm hoặc chi tiết đời sống riêng của người kể (một đồ vật lặp lại, một nhận xét, một lựa chọn đạo lý), để nghe xong nhận ra đúng giọng kênh. |

Nếu thấy dàn ý trùng khuôn với hai tập gần nhất, hoặc trùng hook và thứ tự tiết lộ với bản kênh khác, đổi cách mở, cách kết hoặc thêm cảnh trước khi viết chương.

Cách làm: theo `truyen.md` mục 3, đưa cho LLM **khung và bảng tên**, để ra bản kể của kênh mình chứ không phải bản chép lại.

## 4. Câu tự soát khi viết xong (bước 4)

Gợi ý khi đọc lướt các chương, tự hỏi:

1. Đối chiếu `outline.md` mục "Điểm riêng của tập": các điểm riêng đã nằm trong chương thật chưa, không chỉ trên dàn ý?
2. Mở đầu, cách vả mặt và cách kết có giống hai tập gần nhất không? Chạy `node scripts/names.mjs` và đọc câu đầu, câu cuối chương để so.
3. Mỗi chương có ít nhất một chi tiết cụ thể mà tập khác của kênh không dùng (đồ vật, con số, câu thoại, địa điểm)?
4. Tên nhân vật, kiểu câu thoại và câu cửa miệng có lặp lại từ tập khác không?
5. Nếu truyện đã có kênh khác kể: mở đầu và kết có khác bản của họ không?
6. Một người nghe xong có kể lại được **điều riêng của tập này** trong một câu không?

## 5. Giữ kênh sạch ở mức cả kênh

- Đổi khuôn giữa các tập: kiểu mở, kiểu phản diện, kiểu kết, thể loại phụ (`truyen.md` mục 4 liệt kê các kiểu cảnh), không chạy cùng một công thức đều đặn.
- Tiêu đề, bìa và hình thu nhỏ cũng đổi kiểu giữa các tập, và không sao chép cách đặt tên, bố cục của kênh khác (`dang-bai.md`).
- Đăng chậm mà chắc hơn đăng nhiều mà giống nhau. Tập không qua bảng đổi thì để lại, không đăng cho đủ lịch.
- Video nhiều lượt xem hoặc nhiều thời gian xem mà thuộc dạng yếu: sửa hoặc gỡ trước khi bị quét.
- Khi cần kháng nghị: giữ sẵn `outline.md` (mục "Điểm riêng của tập"), bản nháp và nhật ký trong `tap.md` làm bằng chứng quy trình và đóng góp sáng tạo.
- Nếu bị tắt: kháng nghị bị bác thì gỡ video kém chất lượng, làm lại tập mới, chờ đủ điều kiện đăng ký lại (khoảng 90 ngày theo bài nguồn). Không tạo kênh mới để né: có thể bị báo "kênh liên quan" hoặc bị chấm dứt tài khoản.
