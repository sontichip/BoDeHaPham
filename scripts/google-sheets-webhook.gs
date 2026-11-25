/**
 * HƯỚNG DẪN NHẬN ĐƠN HÀNG TỰ ĐỘNG VỀ GOOGLE SHEETS (MIỄN PHÍ 100%, KHÔNG CẦN HOST)
 *
 * 1. Tạo 1 file Google Sheets mới trên Google Drive của bạn.
 * 2. Vào menu: Tiện ích mở rộng (Extensions) -> Apps Script.
 * 3. Xóa code mặc định, dán toàn bộ đoạn code bên dưới vào và bấm Lưu.
 * 4. Bấm nút "Triển khai" (Deploy) -> "Tùy chọn triển khai mới" (New deployment).
 *    - Chọn loại: Ứng dụng web (Web app)
 *    - Thực thi dưới dạng: Tôi (Me)
 *    - Người có quyền truy cập: Bất kỳ ai (Anyone)
 *    -> Bấm Triển khai và copy đường link Web App (dạng https://script.google.com/macros/s/.../exec).
 * 5. Dán link đó vào biến NEXT_PUBLIC_ORDER_WEBHOOK_URL trong GitHub Secrets (hoặc lib/order-webhook.ts).
 */

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    // Tạo dòng tiêu đề nếu bảng còn trống
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        'Thời gian',
        'Mã đơn',
        'Họ tên',
        'Số điện thoại',
        'Địa chỉ',
        'Sản phẩm',
        'Tạm tính',
        'Phí ship',
        'Tổng tiền (COD)',
        'Ghi chú',
      ]);
    }

    var data = JSON.parse(e.postData.contents);
    sheet.appendRow([
      new Date().toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' }),
      data.code || '',
      data.name || '',
      "'" + (data.phone || ''),
      data.address || '',
      data.items || '',
      data.subtotal || 0,
      data.shippingFee || 0,
      data.total || 0,
      data.note || '',
    ]);

    return ContentService.createTextOutput(
      JSON.stringify({ status: 'ok' })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ status: 'error', message: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
