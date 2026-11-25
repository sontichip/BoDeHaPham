import React from "react";
import Image from "next/image";
import { Star, ShieldCheck, Truck, Sparkles, RefreshCw } from "lucide-react";
import { getAssetUrl } from "@/lib/utils";

interface CustomerFeedback {
  id: number;
  name: string;
  location: string;
  productName: string;
  comment: string;
  image: string;
  rating: number;
}

/**
 * Danh sách cảm nhận & hình ảnh thực tế từ khách hàng (lưu tĩnh ngay trên GitHub Pages).
 * Bạn có thể dễ dàng thay ảnh feedback thật từ Zalo/Facebook vào thư mục public/images/products/
 * và cập nhật nội dung tại đây.
 */
const FEEDBACKS: CustomerFeedback[] = [
  {
    id: 1,
    name: "Chị Minh Hằng",
    location: "Hà Nội",
    productName: "Lá Bồ Đề Thư Pháp Cha & Mẹ",
    comment:
      "Mua cặp thư pháp Cha Mẹ tặng dịp lễ Vu Lan, hộp gấm sang trọng lắm. Đường gân lá sắc nét, bên ngoài đẹp hơn trong ảnh nhiều. Shop đóng gói rất cẩn thận!",
    image: "/images/products/la-bo-de-thu-phap-cha.jpg",
    rating: 5,
  },
  {
    id: 2,
    name: "Anh Quốc Tuấn",
    location: "TP. Hồ Chí Minh",
    productName: "Lá Bồ Đề Treo Xe Lời Phật Dạy",
    comment:
      "Treo trên gương xe nhìn rất trang nhã và yên tâm mỗi khi đi đường xa. Giao hàng nhanh, cho kiểm tra hàng trước khi thanh toán nên mình rất tin tưởng.",
    image: "/images/products/la-bo-de-loi-phat-day-tua-rua.jpg",
    rating: 5,
  },
  {
    id: 3,
    name: "Cô Thanh Mai",
    location: "Ninh Bình",
    productName: "Đại Tranh Mandala Chữ Phúc Đỏ",
    comment:
      "Treo phòng khách ai đến chơi cũng khen tinh tế và ấm cúng. Xương lá bồ đề thật ghép thủ công rất kỳ công, đáng đồng tiền bát gạo.",
    image: "/images/products/tranh-treo-tuong-mandala-chu-phuc.jpg",
    rating: 5,
  },
  {
    id: 4,
    name: "Bạn Đức Anh",
    location: "Đà Nẵng",
    productName: "Lá Bồ Đề Quán Thế Âm - Vạn Sự Bình An",
    comment:
      "Mình đặt 5 lá cho cả nhà để ốp điện thoại và ví tiền. Lá mạ vàng sáng đẹp, ép chắc chắn, chủ shop tư vấn nhiệt tình qua Zalo.",
    image: "/images/products/la-bo-de-van-su-binh-an.jpg",
    rating: 5,
  },
];

const GUARANTEES = [
  {
    icon: Sparkles,
    title: "100% Xương Lá Thật",
    desc: "Chế tác thủ công tỉ mỉ từ lá bồ đề tự nhiên, từng đường gân độc bản.",
  },
  {
    icon: ShieldCheck,
    title: "Kiểm Tra Trước Khi Nhận",
    desc: "Đặt hàng COD không cần cọc, mở kiểm tra ưng ý mới thanh toán.",
  },
  {
    icon: Truck,
    title: "Giao Hàng Toàn Quốc",
    desc: "Đóng gói chống sốc chuyên dụng, miễn phí ship đơn từ 1.000.000đ.",
  },
  {
    icon: RefreshCw,
    title: "Bảo Hành & Đổi Trả",
    desc: "Hỗ trợ đổi mới miễn phí trong 7 ngày nếu có lỗi do vận chuyển.",
  },
];

export function FeedbackSection() {
  return (
    <section className="border-t border-stone-200/70 bg-white/70">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20 space-y-20">
        {/* Cam kết Bồ Đề Hà Phạm */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {GUARANTEES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="p-6 bg-stone-50/90 rounded-2xl border border-stone-200/70 space-y-3"
              >
                <div className="w-10 h-10 rounded-xl bg-amber-100 text-accent flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold text-stone-900">
                  {item.title}
                </h3>
                <p className="text-xs text-stone-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Cảm nhận khách hàng thực tế */}
        <div className="space-y-10">
          <div className="space-y-2 text-center max-w-xl mx-auto">
            <p className="text-[11px] font-semibold tracking-[0.35em] uppercase text-accent">
              Khách hàng thực tế
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-stone-900">
              Cảm Nhận Từ Gia Chủ & Phật Tử
            </h2>
            <p className="text-sm text-stone-500">
              Hơn 1.000+ tác phẩm xương lá bồ đề đã được trao gửi đến tay khách
              hàng trên khắp cả nước.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEEDBACKS.map((fb) => (
              <article
                key={fb.id}
                className="bg-white rounded-2xl border border-stone-200/80 shadow-sm overflow-hidden flex flex-col"
              >
                <div className="relative aspect-[4/3] bg-stone-100">
                  <Image
                    src={getAssetUrl(fb.image)}
                    alt={`Feedback ${fb.productName} từ ${fb.name}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    loading="lazy"
                    className="object-cover"
                  />
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-0.5 text-amber-500">
                      {[...Array(fb.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                    <p className="text-xs text-stone-600 leading-relaxed">
                      &ldquo;{fb.comment}&rdquo;
                    </p>
                  </div>

                  <div className="pt-3 border-t border-stone-100">
                    <p className="text-xs font-bold text-stone-900">
                      {fb.name}{" "}
                      <span className="font-normal text-stone-400">
                        • {fb.location}
                      </span>
                    </p>
                    <p className="text-[11px] text-accent font-medium truncate mt-0.5">
                      Đã thỉnh: {fb.productName}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
