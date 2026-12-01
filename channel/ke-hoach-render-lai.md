# Render lại video 0020–0041 (lập 2026-12-01)

Chờ duyệt tải. 0019 (ts009, tô màu) đã render xong.

## Cách ghép

Mỗi tập chỉ **một loại**, ghép từ nhiều video cùng loại. Cắt mỗi video thành đoạn khoảng 10 phút, gom theo loại vào một tag, đặt số xen kẽ các video; mỗi tập mở đầu bằng một đoạn khác (`footageOffset`).

## Tô màu (tag `mau`): 356 phút, cho 10 tập

| File (`raw/`) | Video | Phút | MB |
|---|---|---|---|
| `mau-01.mp4` | [BV1YcAQzsExd](https://www.bilibili.com/video/BV1YcAQzsExd) | 72 | 536 |
| `mau-02.mp4` | [BV1HaR4BmE9J](https://www.bilibili.com/video/BV1HaR4BmE9J) | 70 | 518 |
| `mau-03.mp4` | [BV1ApAQzgEEM](https://www.bilibili.com/video/BV1ApAQzgEEM) | 65 | 516 |
| `mau-04.mp4` | [BV1prADzMEeY](https://www.bilibili.com/video/BV1prADzMEeY) | 60 | 459 |
| `mau-05.mp4` | [BV1FEwTz3Ei4](https://www.bilibili.com/video/BV1FEwTz3Ei4) | 59 | 444 |
| đã có (tag `paint`) | BV1edQcBsECM | 30 | |

## Sticker, sổ tay (tag `dan`): 167 phút, cho 6 tập

| File (`raw/`) | Video | Phút | MB |
|---|---|---|---|
| `dan-01.mp4` | [BV1GP411474T](https://www.bilibili.com/video/BV1GP411474T) | 84 | 1532 |
| `dan-02.mp4` | [BV1tm396FEy1](https://www.bilibili.com/video/BV1tm396FEy1) | 30 | 967 |
| `dan-03.mp4` | [BV1Luj969EfQ](https://www.bilibili.com/video/BV1Luj969EfQ) | 53 | 777 |

## Nấu ăn, làm bánh (tag `bep`): 121 phút, cho 5 tập

| File (`raw/`) | Video | Phút | MB |
|---|---|---|---|
| `bep-01.mp4` | [BV1QzUfB6EPM](https://www.bilibili.com/video/BV1QzUfB6EPM) | 41 | 1090 |
| `bep-02.mp4` | [BV1sMQFBBEdp](https://www.bilibili.com/video/BV1sMQFBBEdp) | 40 | 1143 |
| `bep-03.mp4` | [BV1Vn8M6dEb2](https://www.bilibili.com/video/BV1Vn8M6dEb2) | 40 | 1060 |

Tải thêm tổng khoảng 9.0 GB.

## Chia tập

| Số | Tập | Loại |
|---|---|---|
| 0020 | tc011 | Sticker |
| 0021 | ts010 | Tô màu |
| 0022 | tc012 | Nấu ăn |
| 0023 | ts011 | Tô màu |
| 0024 | tc013 | Sticker |
| 0025 | ts012 | Tô màu |
| 0026 | tc014 | Nấu ăn |
| 0027 | ts013 | Tô màu |
| 0028 | tc015 | Sticker |
| 0029 | ts014 | Tô màu |
| 0030 | tc016 | Nấu ăn |
| 0031 | ts015 | Tô màu |
| 0032 | tc017 | Sticker |
| 0033 | ts016 | Tô màu |
| 0034 | tc018 | Nấu ăn |
| 0035 | ts017 | Tô màu |
| 0036 | tc019 | Sticker |
| 0037 | ts018 | Tô màu |
| 0038 | tc020 | Nấu ăn |
| 0039 | ts019 | Tô màu |
| 0041 | ts020 | Sticker |

Khi nạp: sửa quy định "một tag, một video nguồn" trong `references/edit-yeu-cau.md` thành "một tag, một loại hình, được nhiều video nguồn".
