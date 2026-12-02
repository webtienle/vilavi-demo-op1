# Website Vilavi (bản demo)

Website B2B dựng bằng Node.js thành trang tĩnh, chạy được trên GitHub Pages. Không cần cài thư viện.

## Chạy tại máy

```
npm run dev
```

Mở http://localhost:4180. Website chính dùng phong cách **chuyên nghiệp**.

Muốn xem lại cả hai phong cách để đối chiếu: `npm run compare` (không dùng bản này để đăng).

## Sửa nội dung

| Cần sửa | File |
|---|---|
| Sản phẩm, thông tin công ty, chính sách | `src/data.js` |
| Trang chủ bản chuyên nghiệp / trẻ trung | `src/theme-pro.js`, `src/theme-fresh.js` |
| Các trang còn lại | `src/pages.js` |
| Màu và bố cục | `src/styles/` |
| Ảnh, logo, clip | `public/assets/` |

## Đưa lên GitHub Pages

1. Tạo repo, push nhánh `main`.
2. Trong repo: Settings > Pages > Source chọn **GitHub Actions**.

Repo và trang Pages công khai thì ai cũng xem được. Chỉ push khi đã hoàn thành danh sách dưới.

## Cần làm trước khi công khai

- [ ] Thay clip `public/assets/video/banner.mp4` (còn chữ tạm)
- [ ] Ảnh bao bì và thông số chính thức của LunaVita
- [ ] Đối chiếu nhãn: dị ứng Crush Dubai, caffeine Iso Whey Zero Cookies & Cream
- [ ] Ảnh còn thiếu: Clear Peach Ice Tea, Hydro Strawberry, Hyper Mass
- [ ] Hotline, email, mạng xã hội, địa chỉ đã xác nhận
- [ ] Pháp chế duyệt nội dung và chữ "độc quyền" (`showExclusive`)
- [ ] Nối biểu mẫu (`formEndpoint`) và dữ liệu tra cứu mã thật
- [ ] Bỏ dải "Bản demo" và thẻ `noindex`
