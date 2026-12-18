import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "149",
  "slug": "ads-policy-compliance-precheck",
  "title": "Tiền kiểm nội dung quảng cáo tránh khóa TKQC và tuân thủ Luật QC 2026",
  "description": "Rà soát nội dung văn bản, hình ảnh, video và trang đích trước khi lên chiến dịch để phòng tránh bị từ chối quảng cáo, vô hiệu hóa tài khoản (Meta/TikTok/Google) và đảm bảo tuân thủ Luật Quảng cáo sửa đổi có hiệu lực từ 01/01/2026.",
  "category": "Quảng cáo Trả phí Đa kênh (Paid Ads & Growth)",
  "language": "vi",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Toàn bộ nội dung mẫu quảng cáo",
      "detail": "Text bài viết, tiêu đề, kịch bản/phụ đề video, hình ảnh thiết kế (kể cả text trên ảnh)."
    },
    {
      "field": "URL Landing Page / Trang đích",
      "detail": "Đường link trang bán hàng, chính sách bảo mật, thông tin doanh nghiệp và tuyên bố miễn trừ trách nhiệm (Disclaimer)."
    },
    {
      "field": "Ngành hàng & Hồ sơ pháp lý",
      "detail": "Loại sản phẩm/dịch vụ, giấy công bố sản phẩm, giấy xác nhận nội dung quảng cáo (nếu thuộc ngành bắt buộc)."
    },
    {
      "field": "Hình thức có KOL/KOC hay không",
      "detail": "Có sử dụng người nổi tiếng/người ảnh hưởng giới thiệu sản phẩm hoặc gắn nhãn quảng cáo hay không."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Kiểm tra tuân thủ Luật Quảng cáo 2026 (Việt Nam) & Giấy phép ngành",
      "actions": [
        "Rà soát các tuyên bố công dụng: loại bỏ từ ngữ khẳng định tuyệt đối ('nhất', 'số 1', 'cam kết 100%', 'chữa khỏi hoàn toàn') nếu không có tài liệu hợp pháp chứng minh theo quy định.",
        "Với quảng cáo có KOL/KOC (người chuyển tải sản phẩm quảng cáo): kiểm tra việc gắn dấu hiệu nhận biết quảng cáo rõ ràng, có tài liệu xác thực đã kiểm tra thông tin sản phẩm trước khi quảng cáo và giấy xác nhận nội dung QC đối với sản phẩm đặc biệt (TPCN, mỹ phẩm, dịch vụ khám chữa bệnh)."
      ]
    },
    {
      "stepTitle": "Rà soát chính sách Personal Attributes và Before/After trên Meta/TikTok",
      "actions": [
        "Loại bỏ câu hỏi nhắm trực tiếp đặc điểm cá nhân tiêu cực ('Bạn đang bị hói/mụn/thừa cân/nợ nần?') -> chuyển sang góc nhìn thứ 3 hoặc kể chuyện ('Nhiều người gặp tình trạng...').",
        "Xóa các hình ảnh Before-After cắt ghép phóng đại gây tự ti cơ thể hoặc cận cảnh bộ phận cơ thể nhạy cảm trên ảnh tĩnh/3 giây đầu video."
      ]
    },
    {
      "stepTitle": "Kiểm tra tính minh bạch trên Landing Page (Chống lỗi Misrepresentation)",
      "actions": [
        "Đảm bảo Footer trang đích hiển thị đầy đủ: Tên pháp nhân/Hộ kinh doanh, Địa chỉ, SĐT/Email liên hệ thật, Chính sách bảo mật, Chính sách đổi trả & hoàn tiền rõ ràng.",
        "Kiểm tra đồng nhất thông tin: giá, khuyến mãi và tên thương hiệu trên quảng cáo phải khớp với trang đích; không dùng đồng hồ đếm ngược giả (reset khi F5)."
      ]
    },
    {
      "stepTitle": "Quét từ khóa/hình ảnh cấm và lỗi kỹ thuật gây khóa TKQC",
      "actions": [
        "Rà soát hình ảnh không chứa logo thương hiệu lớn vi phạm bản quyền, không chứa nút Play/Close giả, không chứa hình ảnh súng đạn/thuốc lá/tiền tệ phản cảm.",
        "Đảm bảo không dùng kỹ thuật che giấu link (Cloaking) hay chuyển hướng bất thường khiến AI của Google/Meta gắn cờ 'Circumventing Systems'."
      ]
    },
    {
      "stepTitle": "Xuất bảng chấm điểm rủi ro và đề xuất viết lại câu chữ an toàn",
      "actions": [
        "Đánh dấu từng câu chữ/khung hình vi phạm (Mức độ Cao/Trung bình/Thấp) kèm lý do theo chính sách nền tảng hoặc Luật QC.",
        "Cung cấp phương án viết lại (Safe Rewrite) giữ nguyên sức thuyết phục bán hàng nhưng vượt qua bộ lọc AI duyệt quảng cáo."
      ]
    }
  ],
  "rules": [
    "Quy tắc chuyển đổi câu văn tránh lỗi Personal Attributes: Thay vì 'Bạn bị [Vấn đề X]?', hãy dùng 'Giải pháp cho người đang gặp [Vấn đề X]' hoặc 'Cách [Nhân vật] cải thiện [Vấn đề X]'.",
    "Nguyên tắc 3 khớp (3-Match Rule) tránh Misrepresentation: (1) Tên doanh nghiệp/thương hiệu, (2) Giá & Ưu đãi, (3) Công dụng sản phẩm phải khớp 100% giữa Ads - Landing Page - Chính sách.",
    "Với Thực phẩm bảo vệ sức khỏe: bắt buộc có khuyến cáo 'Thực phẩm này không phải là thuốc và không có tác dụng thay thế thuốc chữa bệnh' theo quy định."
  ],
  "pitfalls": [
    "Lách luật bằng cách viết lái, chèn ký tự đặc biệt (t.r.ị m.ụ.n, g.i.ả.m c.â.n) khiến hệ thống AI của Meta/TikTok đánh dấu hành vi cố tình lách hệ thống (Circumventing Systems) và khóa vĩnh viễn BM.",
    "Tập trung sửa bài quảng cáo nhưng quên sửa Landing Page thiếu thông tin liên hệ hoặc cam kết quá mức, dẫn đến tài khoản Google Merchant Center / Meta bị khóa.",
    "Thuê KOL/KOC quay video nói quá sự thật về công dụng sản phẩm như thuốc chữa bệnh, gây rủi ro pháp lý cho cả nhãn hàng và KOL theo Luật QC mới."
  ],
  "checklist": [
    "Báo cáo tiền kiểm tuân thủ (Compliance Audit) cho Copy, Visual/Video và Landing Page.",
    "Bảng đối chiếu các điểm vi phạm và phiên bản viết lại an toàn (Original vs Safe Rewrite).",
    "Checklist điều kiện pháp lý bắt buộc theo ngành hàng & quy định KOL/KOC từ 01/01/2026.",
    "Hướng dẫn xử lý nhanh khi bị từ chối nhầm (Appeal SOP) giữ sạch lịch sử tài khoản."
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
