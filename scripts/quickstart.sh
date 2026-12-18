#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="149"
SKILL_SLUG="ads-policy-compliance-precheck"
REPO_URL="https://github.com/vbc-official/ads-policy-compliance-precheck.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Toàn bộ nội dung mẫu quảng cáo" "Text bài viết, tiêu đề, kịch bản/phụ đề video, hình ảnh thiết kế (kể cả text trên ảnh)."
  printf '  - %s: %s\n' "URL Landing Page / Trang đích" "Đường link trang bán hàng, chính sách bảo mật, thông tin doanh nghiệp và tuyên bố miễn trừ trách nhiệm (Disclaimer)."
  printf '  - %s: %s\n' "Ngành hàng & Hồ sơ pháp lý" "Loại sản phẩm/dịch vụ, giấy công bố sản phẩm, giấy xác nhận nội dung quảng cáo (nếu thuộc ngành bắt buộc)."
  printf '  - %s: %s\n' "Hình thức có KOL/KOC hay không" "Có sử dụng người nổi tiếng/người ảnh hưởng giới thiệu sản phẩm hoặc gắn nhãn quảng cáo hay không."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Báo cáo tiền kiểm tuân thủ (Compliance Audit) cho Copy, Visual/Video và Landing Page."
  printf '%s\n' "2. [ ] Bảng đối chiếu các điểm vi phạm và phiên bản viết lại an toàn (Original vs Safe Rewrite)."
  printf '%s\n' "3. [ ] Checklist điều kiện pháp lý bắt buộc theo ngành hàng & quy định KOL/KOC từ 01/01/2026."
  printf '%s\n' "4. [ ] Hướng dẫn xử lý nhanh khi bị từ chối nhầm (Appeal SOP) giữ sạch lịch sử tài khoản."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --playbook)
    printf 'Workflow Playbook for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. Kiểm tra tuân thủ Luật Quảng cáo 2026 (Việt Nam) & Giấy phép ngành"
  printf '   - %s\n' "Rà soát các tuyên bố công dụng: loại bỏ từ ngữ khẳng định tuyệt đối ('nhất', 'số 1', 'cam kết 100%', 'chữa khỏi hoàn toàn') nếu không có tài liệu hợp pháp chứng minh theo quy định."
  printf '   - %s\n' "Với quảng cáo có KOL/KOC (người chuyển tải sản phẩm quảng cáo): kiểm tra việc gắn dấu hiệu nhận biết quảng cáo rõ ràng, có tài liệu xác thực đã kiểm tra thông tin sản phẩm trước khi quảng cáo và giấy xác nhận nội dung QC đối với sản phẩm đặc biệt (TPCN, mỹ phẩm, dịch vụ khám chữa bệnh)."
  printf '%s\n' "2. Rà soát chính sách Personal Attributes và Before/After trên Meta/TikTok"
  printf '   - %s\n' "Loại bỏ câu hỏi nhắm trực tiếp đặc điểm cá nhân tiêu cực ('Bạn đang bị hói/mụn/thừa cân/nợ nần?') -> chuyển sang góc nhìn thứ 3 hoặc kể chuyện ('Nhiều người gặp tình trạng...')."
  printf '   - %s\n' "Xóa các hình ảnh Before-After cắt ghép phóng đại gây tự ti cơ thể hoặc cận cảnh bộ phận cơ thể nhạy cảm trên ảnh tĩnh/3 giây đầu video."
  printf '%s\n' "3. Kiểm tra tính minh bạch trên Landing Page (Chống lỗi Misrepresentation)"
  printf '   - %s\n' "Đảm bảo Footer trang đích hiển thị đầy đủ: Tên pháp nhân/Hộ kinh doanh, Địa chỉ, SĐT/Email liên hệ thật, Chính sách bảo mật, Chính sách đổi trả & hoàn tiền rõ ràng."
  printf '   - %s\n' "Kiểm tra đồng nhất thông tin: giá, khuyến mãi và tên thương hiệu trên quảng cáo phải khớp với trang đích; không dùng đồng hồ đếm ngược giả (reset khi F5)."
  printf '%s\n' "4. Quét từ khóa/hình ảnh cấm và lỗi kỹ thuật gây khóa TKQC"
  printf '   - %s\n' "Rà soát hình ảnh không chứa logo thương hiệu lớn vi phạm bản quyền, không chứa nút Play/Close giả, không chứa hình ảnh súng đạn/thuốc lá/tiền tệ phản cảm."
  printf '   - %s\n' "Đảm bảo không dùng kỹ thuật che giấu link (Cloaking) hay chuyển hướng bất thường khiến AI của Google/Meta gắn cờ 'Circumventing Systems'."
  printf '%s\n' "5. Xuất bảng chấm điểm rủi ro và đề xuất viết lại câu chữ an toàn"
  printf '   - %s\n' "Đánh dấu từng câu chữ/khung hình vi phạm (Mức độ Cao/Trung bình/Thấp) kèm lý do theo chính sách nền tảng hoặc Luật QC."
  printf '   - %s\n' "Cung cấp phương án viết lại (Safe Rewrite) giữ nguyên sức thuyết phục bán hàng nhưng vượt qua bộ lọc AI duyệt quảng cáo."
    printf '\nRules & Guardrails:\n'
  printf '  * %s\n' "Quy tắc chuyển đổi câu văn tránh lỗi Personal Attributes: Thay vì 'Bạn bị [Vấn đề X]?', hãy dùng 'Giải pháp cho người đang gặp [Vấn đề X]' hoặc 'Cách [Nhân vật] cải thiện [Vấn đề X]'."
  printf '  * %s\n' "Nguyên tắc 3 khớp (3-Match Rule) tránh Misrepresentation: (1) Tên doanh nghiệp/thương hiệu, (2) Giá & Ưu đãi, (3) Công dụng sản phẩm phải khớp 100% giữa Ads - Landing Page - Chính sách."
  printf '  * %s\n' "Với Thực phẩm bảo vệ sức khỏe: bắt buộc có khuyến cáo 'Thực phẩm này không phải là thuốc và không có tác dụng thay thế thuốc chữa bệnh' theo quy định."
    ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
