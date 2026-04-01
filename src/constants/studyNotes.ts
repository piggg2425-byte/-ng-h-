export interface StudyNote {
  chapter: string;
  title: string;
  content: string;
  keyPoints: string[];
  formulas?: string[];
  examTips: string[];
}

export const STUDY_NOTES: StudyNote[] = [
  {
    chapter: "Chương 2",
    title: "Hàng hóa, Thị trường và Chủ thể thị trường",
    content: "Hàng hóa là sản phẩm của lao động, có thể thỏa mãn nhu cầu nào đó của con người thông qua trao đổi, mua bán. Hàng hóa có hai thuộc tính: Giá trị sử dụng và Giá trị.",
    keyPoints: [
      "Giá trị sử dụng: Công dụng của vật phẩm, là phạm trù vĩnh viễn.",
      "Giá trị: Lao động xã hội của người sản xuất hàng hóa kết tinh trong hàng hóa, là phạm trù lịch sử.",
      "Lượng giá trị hàng hóa: Được đo bằng thời gian lao động xã hội cần thiết.",
      "Ba nhân tố ảnh hưởng lượng giá trị: Năng suất lao động (tỷ lệ nghịch), Cường độ lao động (không đổi lượng giá trị 1 đơn vị), Mức độ phức tạp của lao động (lao động phức tạp tạo ra nhiều giá trị hơn lao động giản đơn)."
    ],
    formulas: [
      "Giá trị hàng hóa = c + v + m",
      "c: Tư bản bất biến (máy móc, nguyên liệu)",
      "v: Tư bản khả biến (tiền lương)",
      "m: Giá trị thặng dư"
    ],
    examTips: [
      "Phân biệt rõ Năng suất lao động và Cường độ lao động: NSLĐ tăng làm giảm giá trị 1 đơn vị SP, CĐLĐ tăng thì giá trị 1 đơn vị SP không đổi.",
      "Vật phẩm không qua trao đổi thì không phải là hàng hóa."
    ]
  },
  {
    chapter: "Chương 3",
    title: "Giá trị thặng dư trong nền kinh tế thị trường",
    content: "Giá trị thặng dư (m) là bộ phận giá trị mới dôi ra ngoài giá trị sức lao động do công nhân làm thuê tạo ra và bị nhà tư bản chiếm không.",
    keyPoints: [
      "Sức lao động là hàng hóa đặc biệt: Khi sử dụng nó tạo ra giá trị mới lớn hơn giá trị bản thân nó.",
      "Tư bản bất biến (c): Giá trị không thay đổi về lượng, chỉ chuyển dịch vào sản phẩm (máy móc, nhà xưởng, nguyên liệu).",
      "Tư bản khả biến (v): Giá trị biến đổi, tăng lên về lượng thông qua quá trình lao động.",
      "Hai phương pháp sản xuất m: Giá trị thặng dư tuyệt đối (kéo dài ngày lao động) và Giá trị thặng dư tương đối (tăng NSLĐ xã hội, rút ngắn thời gian lao động tất yếu)."
    ],
    formulas: [
      "Tỷ suất giá trị thặng dư: m' = (m/v) * 100%",
      "Khối lượng giá trị thặng dư: M = m' * V",
      "Cấu tạo hữu cơ của tư bản: c/v"
    ],
    examTips: [
      "Giá trị thặng dư siêu ngạch là hình thức biến tướng của giá trị thặng dư tương đối.",
      "Tư bản khả biến (v) là nguồn gốc duy nhất tạo ra m."
    ]
  },
  {
    chapter: "Chương 4",
    title: "Cạnh tranh và Độc quyền",
    content: "Độc quyền là sự liên minh giữa các doanh nghiệp lớn nhằm nắm giữ việc sản xuất và tiêu thụ hàng hóa để thu lợi nhuận độc quyền cao.",
    keyPoints: [
      "Nguyên nhân độc quyền: Tích tụ và tập trung sản xuất, sự phát triển của KH-KT, tín dụng.",
      "Lợi nhuận độc quyền: Cao hơn lợi nhuận bình quân.",
      "Độc quyền nhà nước: Sự kết hợp sức mạnh của tổ chức độc quyền tư nhân với sức mạnh của nhà nước."
    ],
    examTips: [
      "Độc quyền không thủ tiêu cạnh tranh, mà làm cạnh tranh trở nên gay gắt hơn.",
      "Xuất khẩu tư bản là đặc điểm cơ bản của CN tư bản độc quyền."
    ]
  }
];
