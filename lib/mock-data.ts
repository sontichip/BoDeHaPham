import type { Product } from '@/types';

export const PRODUCTS: Product[] = [
  // ==================== 1. TRANH TREO TƯỜNG ====================
  {
    id: 1,
    name: 'Đại Tranh Mandala Xương Lá Bồ Đề Chữ Phúc Đỏ Khổ Lớn',
    slug: 'dai-tranh-mandala-xuong-la-bo-de-chu-phuc',
    price: 4500000,
    original_price: 5200000,
    category: 'wall-art',
    imageUrls: [
      '/images/products/tranh-treo-tuong-mandala-chu-phuc.jpg',
    ],
    description:
      'Tuyệt tác tranh nghệ thuật khổ lớn xếp tay tỉ mỉ từ hàng trăm xương lá bồ đề tự nhiên tạo hình Mandala tròn viên mãn. Điểm nhấn thư pháp chữ Phúc đỏ son rực rỡ, mang lại tài lộc, vượng khí và sự bình an viên mãn cho phòng khách hoặc phòng thờ.',
    stock: 3,
  },

  // ==================== 2. THƯ PHÁP HỘP GẤM & ỐP LƯNG ====================
  {
    id: 2,
    name: 'Lá Bồ Đề Thư Pháp Cha - Kèm Hộp Gấm Cao Cấp',
    slug: 'la-bo-de-thu-phap-cha',
    price: 250000,
    original_price: 300000,
    category: 'calligraphy',
    imageUrls: [
      '/images/products/la-bo-de-thu-phap-cha.jpg',
      '/images/products/la-bo-de-thu-phap-me.jpg',
    ],
    description:
      "Thư pháp chữ Cha nghệ thuật trên xương lá bồ đề mạ vàng: 'Cha là Bầu trời, Con là Hạt Bụi / Con lăn vào Cha từ bé đến muôn đời!'. Đựng trong hộp gấm nhung sang trọng, món quà báo hiếu ý nghĩa và thiêng liêng.",
    stock: 35,
  },
  {
    id: 3,
    name: 'Lá Bồ Đề Thư Pháp Mẹ - Kèm Hộp Gấm Cao Cấp',
    slug: 'la-bo-de-thu-phap-me',
    price: 250000,
    original_price: 300000,
    category: 'calligraphy',
    imageUrls: [
      '/images/products/la-bo-de-thu-phap-me.jpg',
      '/images/products/la-bo-de-thu-phap-cha.jpg',
    ],
    description:
      "Thư pháp chữ Mẹ dáng gánh gồng trên xương lá bồ đề mạ vàng: 'Đường đời sương gió ngút ngàn / Vì con hạnh phúc chẳng từ gian nan'. Món quà tri ân đấng sinh thành sâu sắc.",
    stock: 42,
  },
  {
    id: 4,
    name: 'Lá Bồ Đề Thư Pháp Vạn Sự Bình An (Bản Ốp Lưng / Ví Tiền)',
    slug: 'la-bo-de-thu-phap-van-su-binh-an-op-lung',
    price: 120000,
    original_price: 160000,
    category: 'calligraphy',
    imageUrls: [
      '/images/products/sp-14.jpg',
      '/images/products/sp-15.jpg',
      '/images/products/sp-38.jpg',
    ],
    description:
      'Xương lá bồ đề mạ vàng ép plastic trong suốt cao cấp, viết thư pháp nghệ thuật "Vạn Sự Bình An" kèm triện đỏ trang trọng. Kích thước vừa vặn để sau ốp điện thoại, ví tiền hoặc sổ tay cầu bình an.',
    stock: 60,
  },
  {
    id: 5,
    name: 'Lá Bồ Đề Thư Pháp Hoa Sen - Vạn Sự Bình An',
    slug: 'la-bo-de-thu-phap-hoa-sen-van-su-binh-an',
    price: 135000,
    original_price: 170000,
    category: 'calligraphy',
    imageUrls: [
      '/images/products/sp-22.jpg',
      '/images/products/sp-24.jpg',
    ],
    description:
      'Sự kết hợp hài hòa giữa hoa sen hồng thanh tịnh và nét chữ thư pháp "Vạn Sự Bình An" trên nền xương lá bồ đề mạ vàng óng ánh. Thích hợp để ốp điện thoại, ví hoặc làm quà tặng ý nghĩa.',
    stock: 50,
  },
  {
    id: 6,
    name: 'Lá Bồ Đề Thư Pháp Hoa Sen - Chữ Lộc Tài Vượng',
    slug: 'la-bo-de-thu-phap-hoa-sen-chu-loc',
    price: 135000,
    original_price: 170000,
    category: 'calligraphy',
    imageUrls: [
      '/images/products/sp-24.jpg',
      '/images/products/sp-22.jpg',
    ],
    description:
      'Xương lá bồ đề mạ vàng in hoa sen tươi thắm kết hợp thư pháp chữ Lộc phóng khoáng, mang ý nghĩa chiêu tài, hút lộc, kinh doanh hanh thông và thuận buồm xuôi gió.',
    stock: 48,
  },
  {
    id: 7,
    name: 'Lá Bồ Đề Thư Pháp Chữ Tâm - Tâm An Vạn Sự An',
    slug: 'la-bo-de-thu-phap-chu-tam-op-lung',
    price: 120000,
    original_price: 160000,
    category: 'calligraphy',
    imageUrls: [
      '/images/products/sp-29.jpg',
      '/images/products/sp-31.jpg',
    ],
    description:
      'Thư pháp chữ Tâm uyển chuyển trên xương lá bồ đề tự nhiên mạ vàng, nhắc nhở giữ tâm an lạc giữa cuộc sống bộn bề. Ép plastic bền đẹp, không phai màu theo thời gian.',
    stock: 65,
  },
  {
    id: 8,
    name: 'Lá Bồ Đề Thư Pháp Chữ An - Vạn Sự Bình An',
    slug: 'la-bo-de-thu-phap-chu-an-op-lung',
    price: 120000,
    original_price: 160000,
    category: 'calligraphy',
    imageUrls: [
      '/images/products/sp-13.jpg',
      '/images/products/sp-32.jpg',
    ],
    description:
      'Chữ An thư pháp bay bổng cùng lời chúc "Vạn Sự Bình An" in sắc nét trên xương lá bồ đề mạ vàng. Phù hợp mang theo bên mình trong ví tiền hoặc ốp lưng điện thoại.',
    stock: 70,
  },
  {
    id: 9,
    name: 'Lá Bồ Đề Thư Pháp Chữ Phúc - Như Ý Cát Tường',
    slug: 'la-bo-de-thu-phap-chu-phuc-op-lung',
    price: 120000,
    original_price: 160000,
    category: 'calligraphy',
    imageUrls: [
      '/images/products/sp-16.jpg',
      '/images/products/sp-39.jpg',
    ],
    description:
      'Xương lá bồ đề mạ vàng in thư pháp chữ Phúc truyền thống, gửi gắm ước nguyện phúc lộc đầy nhà, vạn sự như ý. Nhỏ gọn, tinh tế, bền đẹp vĩnh cửu.',
    stock: 55,
  },

  // ==================== 3. LÁ BỒ ĐỀ HỘ MỆNH (PHẬT & CHÚ TIỂU) ====================
  {
    id: 10,
    name: 'Lá Bồ Đề Mạ Vàng Quán Thế Âm - Vạn Sự Bình An',
    slug: 'la-bo-de-quan-the-am-van-su-binh-an',
    price: 150000,
    original_price: 200000,
    category: 'leaves',
    imageUrls: [
      '/images/products/sp-01.jpg',
      '/images/products/sp-02.jpg',
      '/images/products/la-bo-de-van-su-binh-an.jpg',
    ],
    description:
      'Lá bồ đề mạ vàng ép plastic cao cấp in hình Phật Bà Quán Thế Âm tọa đài sen và thư pháp Vạn Sự Bình An. Thích hợp để ốp lưng điện thoại, ví tiền, bàn thờ hoặc mang theo bên mình cầu bình an, hộ mệnh.',
    stock: 88,
  },
  {
    id: 11,
    name: 'Lá Bồ Đề Mạ Vàng Phật Thích Ca Mâu Ni - Vạn Sự Bình An',
    slug: 'la-bo-de-phat-thich-ca-van-su-binh-an',
    price: 150000,
    original_price: 200000,
    category: 'leaves',
    imageUrls: [
      '/images/products/sp-05.jpg',
      '/images/products/sp-12.jpg',
    ],
    description:
      'Hình ảnh Đức Phật Thích Ca Mâu Ni trang nghiêm tọa đài sen vàng trên nền xương lá bồ đề tự nhiên mạ vàng. Mang lại năng lượng an lành, trí tuệ sáng suốt và bình an cho gia chủ.',
    stock: 75,
  },
  {
    id: 12,
    name: 'Lá Bồ Đề Cỡ Nhỏ Quán Thế Âm - Vạn Sự Bình An (Để Ốp / Ví)',
    slug: 'la-bo-de-co-nho-quan-the-am-de-op-vi',
    price: 120000,
    original_price: 150000,
    category: 'leaves',
    imageUrls: [
      '/images/products/sp-09.jpg',
      '/images/products/sp-10.jpg',
      '/images/products/sp-11.jpg',
    ],
    description:
      'Phiên bản lá bồ đề cỡ gọn chuyên dụng để sau ốp điện thoại hoặc trong ví tiền, in sắc nét tôn tượng Quán Thế Âm Bồ Tát và chữ thư pháp Vạn Sự Bình An.',
    stock: 95,
  },
  {
    id: 13,
    name: 'Lá Bồ Đề Nét Mực Phật Thích Ca Niêm Hoa Vi Tiếu',
    slug: 'la-bo-de-net-muc-phat-thich-ca-niem-hoa',
    price: 140000,
    original_price: 180000,
    category: 'leaves',
    imageUrls: [
      '/images/products/sp-40.jpg',
      '/images/products/sp-41.jpg',
      '/images/products/sp-43.jpg',
    ],
    description:
      'Nét vẽ mực đen cổ điển khắc họa tôn tượng Đức Phật Thích Ca cầm cành hoa sen (Niêm Hoa Vi Tiếu) nổi bật trên xương lá bồ đề mạ vàng lấp lánh. Tối giản, thanh tao và sâu sắc.',
    stock: 60,
  },
  {
    id: 14,
    name: 'Lá Bồ Đề Chú Tiểu Hoan Hỉ Áo Nâu - Bình An',
    slug: 'la-bo-de-chu-tieu-hoan-hi-ao-nau-binh-an',
    price: 110000,
    original_price: 140000,
    category: 'leaves',
    imageUrls: [
      '/images/products/sp-17.jpg',
      '/images/products/sp-19.jpg',
    ],
    description:
      'Hình ảnh chú tiểu áo nâu chắp tay mỉm cười hoan hỉ kèm chữ "Bình An" dễ thương trên xương lá bồ đề mạ vàng. Rất được các bạn trẻ và gia đình ưa chuộng để ốp điện thoại, làm quà tặng.',
    stock: 80,
  },
  {
    id: 15,
    name: 'Lá Bồ Đề Chú Tiểu Tứ Không (Che Mắt) - Bình An',
    slug: 'la-bo-de-chu-tieu-che-mat-binh-an',
    price: 110000,
    original_price: 140000,
    category: 'leaves',
    imageUrls: [
      '/images/products/sp-18.jpg',
      '/images/products/sp-20.jpg',
    ],
    description:
      'Chú tiểu áo lam che mắt theo triết lý "Không nhìn điều xấu" giúp giữ tâm hồn thanh tịnh, an yên. Ép plastic trong suốt cao cấp trên xương lá bồ đề thật mạ vàng.',
    stock: 68,
  },
  {
    id: 16,
    name: 'Lá Bồ Đề Chú Tiểu Áo Cam Ngồi Thiền - Bình An',
    slug: 'la-bo-de-chu-tieu-ao-cam-ngoi-thien',
    price: 110000,
    original_price: 140000,
    category: 'leaves',
    imageUrls: [
      '/images/products/sp-19.jpg',
      '/images/products/sp-17.jpg',
    ],
    description:
      'Chú tiểu áo cam tươi tắn ngồi thiền an nhiên kèm thư pháp "Bình An" trên nền lá bồ đề mạ vàng. Mang đến niềm vui, sự thư thái và may mắn mỗi ngày.',
    stock: 72,
  },
  {
    id: 17,
    name: 'Lá Bồ Đề Chú Tiểu Tứ Không (Bịt Tai) - Bình An',
    slug: 'la-bo-de-chu-tieu-bit-tai-binh-an',
    price: 110000,
    original_price: 140000,
    category: 'leaves',
    imageUrls: [
      '/images/products/sp-20.jpg',
      '/images/products/sp-18.jpg',
    ],
    description:
      'Chú tiểu áo lam bịt tai biểu trưng cho "Không nghe điều thị phi", nhắc nhở sống tích cực và bao dung. Sản phẩm thủ công trên xương lá bồ đề mạ vàng sắc nét.',
    stock: 64,
  },
  {
    id: 18,
    name: 'Lá Bồ Đề Chú Tiểu Chắp Tay - Bình An Vạn Sự & Tài Lộc Hanh Thông',
    slug: 'la-bo-de-chu-tieu-chap-tay-binh-an-tai-loc',
    price: 125000,
    original_price: 160000,
    category: 'leaves',
    imageUrls: [
      '/images/products/sp-23.jpg',
    ],
    description:
      'Chú tiểu áo lam chắp tay thành kính kèm đôi câu chúc "Bình An Vạn Sự - Tài Lộc Hanh Thông" in tinh xảo trên xương lá bồ đề mạ vàng bản to. Món quà ý nghĩa cho người thân, bạn bè.',
    stock: 52,
  },

  // ==================== 4. LÁ BỒ ĐỀ TREO XE TUA RUA ====================
  {
    id: 19,
    name: 'Lá Bồ Đề Treo Xe Lời Phật Dạy - Bánh Xe Pháp Luân & Tua Rua Vàng',
    slug: 'la-bo-de-treo-xe-loi-phat-day',
    price: 180000,
    original_price: 220000,
    category: 'car-charm',
    imageUrls: [
      '/images/products/sp-06.jpg',
      '/images/products/la-bo-de-loi-phat-day-tua-rua.jpg',
    ],
    description:
      "Lá bồ đề mạ vàng in kinh Phật: 'Không làm các việc ác - Chăm làm các việc lành - Giữ tâm ý trong sạch - Là lời chư Phật dạy' cùng biểu tượng Bánh Xe Pháp Luân. Kèm dây thắt cát tường tua rua vàng phong thủy treo ô tô, góc học tập.",
    stock: 50,
  },
  {
    id: 20,
    name: 'Lá Bồ Đề Treo Xe Quán Thế Âm - Vạn Sự Bình An (Tua Rua Vàng)',
    slug: 'la-bo-de-treo-xe-quan-the-am-tua-rua-vang',
    price: 180000,
    original_price: 230000,
    category: 'car-charm',
    imageUrls: [
      '/images/products/sp-07.jpg',
      '/images/products/sp-01.jpg',
    ],
    description:
      'Dây treo gương ô tô phong thủy kết hợp xương lá bồ đề mạ vàng in tôn tượng Quán Thế Âm Bồ Tát và tua rua vàng rực rỡ, cầu thượng lộ bình an trên mọi cung đường.',
    stock: 60,
  },
  {
    id: 21,
    name: 'Lá Bồ Đề Treo Xe Phật Thích Ca Mâu Ni - Vạn Sự Bình An (Tua Rua Vàng)',
    slug: 'la-bo-de-treo-xe-phat-thich-ca-tua-rua-vang',
    price: 180000,
    original_price: 230000,
    category: 'car-charm',
    imageUrls: [
      '/images/products/sp-08.jpg',
      '/images/products/sp-37.jpg',
    ],
    description:
      'Tôn tượng Đức Phật Thích Ca Mâu Ni trang nghiêm in trên lá bồ đề mạ vàng kèm dây treo tua rua vàng sang trọng. Treo gương chiếu hậu ô tô giúp vững tâm tay lái, bình an vạn dặm.',
    stock: 58,
  },
  {
    id: 22,
    name: 'Lá Bồ Đề Treo Xe Hiếu Đạo Gia Đình - Vạn Sự Bình An (Tua Rua Vàng)',
    slug: 'la-bo-de-treo-xe-hieu-dao-gia-dinh',
    price: 180000,
    original_price: 220000,
    category: 'car-charm',
    imageUrls: [
      '/images/products/sp-21.jpg',
    ],
    description:
      'In lời răn dạy sâu sắc về phúc đức: "Được phụng dưỡng mẹ cha / Yêu thương gia đình mình / Được hành nghề thích hợp / Là phúc đức lớn nhất - Vạn Sự Bình An" kèm tua rua vàng treo xe hoặc treo phòng làm việc.',
    stock: 45,
  },
  {
    id: 23,
    name: 'Lá Bồ Đề Treo Xe Lời Phật Dạy Hoa Sen Hồng (Tua Rua Vàng)',
    slug: 'la-bo-de-treo-xe-loi-phat-day-hoa-sen-hong',
    price: 180000,
    original_price: 220000,
    category: 'car-charm',
    imageUrls: [
      '/images/products/sp-33.jpg',
      '/images/products/sp-34.jpg',
    ],
    description:
      'Phiên bản Lời Phật Dạy điểm xuyết đóa hoa sen hồng thanh khiết trên xương lá bồ đề mạ vàng kèm tua rua vàng phong thủy. Nhẹ nhàng, trang nhã khi treo xe ô tô hoặc góc thiền.',
    stock: 48,
  },
  {
    id: 24,
    name: 'Lá Bồ Đề Treo Xe Lời Phật Dạy & Tôn Tượng Đức Phật (Tua Rua Vàng)',
    slug: 'la-bo-de-treo-xe-loi-phat-day-duc-phat',
    price: 185000,
    original_price: 230000,
    category: 'car-charm',
    imageUrls: [
      '/images/products/sp-34.jpg',
      '/images/products/sp-33.jpg',
    ],
    description:
      'Kết hợp hình ảnh Đức Phật tọa đài sen hồng phía trên và 4 câu kệ Lời Phật Dạy sắc nét phía dưới, kèm dây treo tua rua vàng bền đẹp, giúp tâm an trí sáng trên mọi nẻo đường.',
    stock: 44,
  },
  {
    id: 25,
    name: 'Lá Bồ Đề Treo Xe Thư Pháp Chữ Tâm (Tua Rua Vàng)',
    slug: 'la-bo-de-treo-xe-thu-phap-chu-tam',
    price: 165000,
    original_price: 200000,
    category: 'car-charm',
    imageUrls: [
      '/images/products/sp-03.jpg',
      '/images/products/sp-29.jpg',
    ],
    description:
      'Dây treo phong thủy lá bồ đề mạ vàng viết thư pháp chữ Tâm phóng khoáng kèm tua rua vàng nổi bật. Quà tặng tinh tế cho chủ xe mới hoặc treo bàn làm việc.',
    stock: 62,
  },
  {
    id: 26,
    name: 'Lá Bồ Đề Treo Xe Thư Pháp Chữ An (Tua Rua Vàng)',
    slug: 'la-bo-de-treo-xe-thu-phap-chu-an',
    price: 165000,
    original_price: 200000,
    category: 'car-charm',
    imageUrls: [
      '/images/products/sp-04.jpg',
      '/images/products/sp-13.jpg',
    ],
    description:
      'Thư pháp chữ An - Vạn Sự Bình An kết hợp tua rua vàng cát tường, biểu trưng cho sự bình an, vững vàng tay lái và mọi điều suôn sẻ.',
    stock: 56,
  },
  {
    id: 27,
    name: 'Lá Bồ Đề Treo Xe Thư Pháp Chữ Lộc (Tua Rua Vàng)',
    slug: 'la-bo-de-treo-xe-thu-phap-chu-loc',
    price: 165000,
    original_price: 200000,
    category: 'car-charm',
    imageUrls: [
      '/images/products/sp-25.jpg',
      '/images/products/sp-28.jpg',
    ],
    description:
      'Xương lá bồ đề mạ vàng in thư pháp chữ Lộc kèm dây treo tua rua vàng, thu hút tài lộc, may mắn cho gia chủ và doanh nhân thường xuyên di chuyển.',
    stock: 54,
  },
  {
    id: 28,
    name: 'Lá Bồ Đề Treo Xe Thư Pháp Chữ Phúc (Tua Rua Vàng)',
    slug: 'la-bo-de-treo-xe-thu-phap-chu-phuc',
    price: 165000,
    original_price: 200000,
    category: 'car-charm',
    imageUrls: [
      '/images/products/sp-36.jpg',
      '/images/products/sp-42.jpg',
      '/images/products/sp-26.jpg',
    ],
    description:
      'Thư pháp chữ Phúc đậm nét nghệ thuật trên nền xương lá bồ đề mạ vàng kèm tua rua vàng rực rỡ, mang phúc lành và bình an đến với mọi hành trình.',
    stock: 50,
  },
  {
    id: 29,
    name: 'Lá Bồ Đề Treo Xe Thư Pháp Chữ Thọ (Tua Rua Vàng)',
    slug: 'la-bo-de-treo-xe-thu-phap-chu-tho',
    price: 165000,
    original_price: 200000,
    category: 'car-charm',
    imageUrls: [
      '/images/products/sp-30.jpg',
    ],
    description:
      'Xương lá bồ đề mạ vàng thư pháp chữ Thọ kèm dây treo tua rua vàng, biểu tượng của sức khỏe dồi dào, trường thọ và an khang. Món quà chúc thọ, tặng ông bà cha mẹ đầy ý nghĩa.',
    stock: 40,
  },
  {
    id: 30,
    name: 'Lá Bồ Đề Treo Xe Thư Pháp Vạn Sự Bình An (Tua Rua Vàng)',
    slug: 'la-bo-de-treo-xe-thu-phap-van-su-binh-an',
    price: 165000,
    original_price: 200000,
    category: 'car-charm',
    imageUrls: [
      '/images/products/sp-35.jpg',
      '/images/products/sp-14.jpg',
    ],
    description:
      'Bộ chữ thư pháp "Vạn Sự Bình An" bố cục cân đối, sắc nét trên lá bồ đề mạ vàng đi kèm dây treo tua rua vàng sang trọng.',
    stock: 55,
  },
  {
    id: 31,
    name: 'Lá Bồ Đề Treo Xe Nét Mực Quán Thế Âm - Bản Mạ Vàng (Tua Rua Vàng)',
    slug: 'la-bo-de-treo-xe-net-muc-quan-the-am-vang',
    price: 185000,
    original_price: 230000,
    category: 'car-charm',
    imageUrls: [
      '/images/products/sp-27.jpg',
      '/images/products/sp-44.jpg',
    ],
    description:
      'Tôn tượng Quán Thế Âm Bồ Tát vẽ nét mực đen thanh thoát trên xương lá bồ đề mạ vàng óng, phối tua rua vàng tạo nên vẻ đẹp vừa cổ điển vừa sang trọng.',
    stock: 42,
  },
  {
    id: 32,
    name: 'Lá Bồ Đề Xương Trắng Nguyên Bản Treo Xe Quán Thế Âm (Tua Rua Vàng)',
    slug: 'la-bo-de-xuong-trang-treo-xe-quan-the-am',
    price: 195000,
    original_price: 250000,
    category: 'car-charm',
    imageUrls: [
      '/images/products/sp-44.jpg',
      '/images/products/sp-27.jpg',
    ],
    description:
      'Phiên bản đặc biệt giữ nguyên sắc trắng tinh khôi tự nhiên của xương lá bồ đề, nổi bật tôn tượng Quán Thế Âm nét mực đen sắc sảo cùng dây tua rua vàng. Thanh tịnh, độc đáo và hiếm có.',
    stock: 28,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: string): Product[] {
  if (!category || category === 'all') return PRODUCTS;
  return PRODUCTS.filter((p) => p.category === category);
}

export function getFeaturedProducts(limit = 6): Product[] {
  return PRODUCTS.slice(0, limit);
}
