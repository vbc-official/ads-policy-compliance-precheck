---
name: ads-policy-compliance-precheck
description: >-
  Kích hoạt khi: Doanh nghiệp chạy quảng cáo các ngành hàng nhạy cảm/có điều kiện (Mỹ phẩm, Thực phẩm chức năng, Y tế/Nha khoa/Thẩm mỹ, Tài chính, Bất động sản, Giáo dục). Rà soát nội dung văn bản, hình ảnh, video và trang đích trước khi lên chiến dịch để phòng tránh bị từ chối quảng cáo, vô hiệu hóa tài khoản (Meta/TikTok/Google) và đảm bảo tuân thủ Luật Quảng cáo sửa đổi có hiệu lực từ 01/01/2026. Đầu ra: Báo cáo tiền kiểm tuân thủ (Compliance Audit) cho Copy, Visual/Video và Landing Page.
---

# Tiền kiểm nội dung quảng cáo tránh khóa TKQC và tuân thủ Luật QC 2026

> **Nhóm chuyên môn:** Quảng cáo Trả phí Đa kênh (Paid Ads & Growth) | **Repository:** `vbc-official/ads-policy-compliance-precheck`

## 1. Khi nào kích hoạt
- Doanh nghiệp chạy quảng cáo các ngành hàng nhạy cảm/có điều kiện (Mỹ phẩm, Thực phẩm chức năng, Y tế/Nha khoa/Thẩm mỹ, Tài chính, Bất động sản, Giáo dục).
- Tài khoản quảng cáo từng bị gắn cờ 'Circumventing Systems', 'Unacceptable Business Practices' hoặc bị từ chối bài viết liên tục.
- Cần kiểm tra tính hợp pháp của nội dung quảng cáo có sử dụng người có ảnh hưởng (KOL/KOC) theo quy định Luật Quảng cáo sửa đổi 2025 (hiệu lực từ 01/01/2026).

## 2. Căn cứ pháp lý & Chuẩn nghiệp vụ
- Luật sửa đổi, bổ sung một số điều của Luật Quảng cáo (số 75/2025/QH15, hiệu lực từ 01/01/2026): quy định chặt chẽ về quảng cáo trên mạng, trách nhiệm của người chuyển tải sản phẩm quảng cáo (KOL/KOC), minh bạch nội dung quảng cáo và nghĩa vụ cung cấp tài liệu chứng minh công dụng.
- Meta Advertising Standards (Personal Attributes, Health & Wellness, Before/After, Financial Products, Misleading Claims).
- TikTok Advertising Policies & Google Ads Policies (Misrepresentation, Healthcare and Medicines, Personalized Advertising).

## 3. Dữ liệu đầu vào cần thu thập
| Thông tin cần có | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Toàn bộ nội dung mẫu quảng cáo** | Text bài viết, tiêu đề, kịch bản/phụ đề video, hình ảnh thiết kế (kể cả text trên ảnh). |
| **URL Landing Page / Trang đích** | Đường link trang bán hàng, chính sách bảo mật, thông tin doanh nghiệp và tuyên bố miễn trừ trách nhiệm (Disclaimer). |
| **Ngành hàng & Hồ sơ pháp lý** | Loại sản phẩm/dịch vụ, giấy công bố sản phẩm, giấy xác nhận nội dung quảng cáo (nếu thuộc ngành bắt buộc). |
| **Hình thức có KOL/KOC hay không** | Có sử dụng người nổi tiếng/người ảnh hưởng giới thiệu sản phẩm hoặc gắn nhãn quảng cáo hay không. |

## 4. Quy trình thực hiện từng bước
### Bước 1: Kiểm tra tuân thủ Luật Quảng cáo 2026 (Việt Nam) & Giấy phép ngành
  - Rà soát các tuyên bố công dụng: loại bỏ từ ngữ khẳng định tuyệt đối ('nhất', 'số 1', 'cam kết 100%', 'chữa khỏi hoàn toàn') nếu không có tài liệu hợp pháp chứng minh theo quy định.
  - Với quảng cáo có KOL/KOC (người chuyển tải sản phẩm quảng cáo): kiểm tra việc gắn dấu hiệu nhận biết quảng cáo rõ ràng, có tài liệu xác thực đã kiểm tra thông tin sản phẩm trước khi quảng cáo và giấy xác nhận nội dung QC đối với sản phẩm đặc biệt (TPCN, mỹ phẩm, dịch vụ khám chữa bệnh).

### Bước 2: Rà soát chính sách Personal Attributes và Before/After trên Meta/TikTok
  - Loại bỏ câu hỏi nhắm trực tiếp đặc điểm cá nhân tiêu cực ('Bạn đang bị hói/mụn/thừa cân/nợ nần?') -> chuyển sang góc nhìn thứ 3 hoặc kể chuyện ('Nhiều người gặp tình trạng...').
  - Xóa các hình ảnh Before-After cắt ghép phóng đại gây tự ti cơ thể hoặc cận cảnh bộ phận cơ thể nhạy cảm trên ảnh tĩnh/3 giây đầu video.

### Bước 3: Kiểm tra tính minh bạch trên Landing Page (Chống lỗi Misrepresentation)
  - Đảm bảo Footer trang đích hiển thị đầy đủ: Tên pháp nhân/Hộ kinh doanh, Địa chỉ, SĐT/Email liên hệ thật, Chính sách bảo mật, Chính sách đổi trả & hoàn tiền rõ ràng.
  - Kiểm tra đồng nhất thông tin: giá, khuyến mãi và tên thương hiệu trên quảng cáo phải khớp với trang đích; không dùng đồng hồ đếm ngược giả (reset khi F5).

### Bước 4: Quét từ khóa/hình ảnh cấm và lỗi kỹ thuật gây khóa TKQC
  - Rà soát hình ảnh không chứa logo thương hiệu lớn vi phạm bản quyền, không chứa nút Play/Close giả, không chứa hình ảnh súng đạn/thuốc lá/tiền tệ phản cảm.
  - Đảm bảo không dùng kỹ thuật che giấu link (Cloaking) hay chuyển hướng bất thường khiến AI của Google/Meta gắn cờ 'Circumventing Systems'.

### Bước 5: Xuất bảng chấm điểm rủi ro và đề xuất viết lại câu chữ an toàn
  - Đánh dấu từng câu chữ/khung hình vi phạm (Mức độ Cao/Trung bình/Thấp) kèm lý do theo chính sách nền tảng hoặc Luật QC.
  - Cung cấp phương án viết lại (Safe Rewrite) giữ nguyên sức thuyết phục bán hàng nhưng vượt qua bộ lọc AI duyệt quảng cáo.

## 5. Công thức & Quy tắc kiểm soát
- Quy tắc chuyển đổi câu văn tránh lỗi Personal Attributes: Thay vì 'Bạn bị [Vấn đề X]?', hãy dùng 'Giải pháp cho người đang gặp [Vấn đề X]' hoặc 'Cách [Nhân vật] cải thiện [Vấn đề X]'.
- Nguyên tắc 3 khớp (3-Match Rule) tránh Misrepresentation: (1) Tên doanh nghiệp/thương hiệu, (2) Giá & Ưu đãi, (3) Công dụng sản phẩm phải khớp 100% giữa Ads - Landing Page - Chính sách.
- Với Thực phẩm bảo vệ sức khỏe: bắt buộc có khuyến cáo 'Thực phẩm này không phải là thuốc và không có tác dụng thay thế thuốc chữa bệnh' theo quy định.

## 6. Lỗi thường gặp & Checklist nghiệm thu
### Lỗi thực tế cần tránh
- [!] Lách luật bằng cách viết lái, chèn ký tự đặc biệt (t.r.ị m.ụ.n, g.i.ả.m c.â.n) khiến hệ thống AI của Meta/TikTok đánh dấu hành vi cố tình lách hệ thống (Circumventing Systems) và khóa vĩnh viễn BM.
- [!] Tập trung sửa bài quảng cáo nhưng quên sửa Landing Page thiếu thông tin liên hệ hoặc cam kết quá mức, dẫn đến tài khoản Google Merchant Center / Meta bị khóa.
- [!] Thuê KOL/KOC quay video nói quá sự thật về công dụng sản phẩm như thuốc chữa bệnh, gây rủi ro pháp lý cho cả nhãn hàng và KOL theo Luật QC mới.

### Checklist đầu ra bắt buộc
- [ ] Báo cáo tiền kiểm tuân thủ (Compliance Audit) cho Copy, Visual/Video và Landing Page.
- [ ] Bảng đối chiếu các điểm vi phạm và phiên bản viết lại an toàn (Original vs Safe Rewrite).
- [ ] Checklist điều kiện pháp lý bắt buộc theo ngành hàng & quy định KOL/KOC từ 01/01/2026.
- [ ] Hướng dẫn xử lý nhanh khi bị từ chối nhầm (Appeal SOP) giữ sạch lịch sử tài khoản.
