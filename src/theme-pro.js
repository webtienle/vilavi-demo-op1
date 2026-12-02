// Phong cách 1: chuyên nghiệp, đáng tin. Điểm nhấn: đường đi của một hộp hàng chính ngạch.
module.exports = {
  dir: 'chuyen-nghiep', label: 'chuyên nghiệp', css: 'pro',
  fonts: 'https://fonts.googleapis.com/css2?family=Google+Sans:wght@400;500;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap',
  home(h, { D, A, positioning }) {
    return `
<div class="hero">
  <div class="wrap hero-grid">
    <div class="hero-copy">
      <p class="positioning">${positioning}</p>
      <h1><span>${D.company.slogan[0]}</span> <span>${D.company.slogan[1]}</span></h1>
      <p class="hero-lead">Vilavi đưa BioTechUSA và LunaVita đến cửa hàng, nhà thuốc và phòng tập bằng con đường rõ ràng từ hãng đến kệ.</p>
      <div class="actions"><a class="btn sky" href="dang-ky.html">Đăng ký đại lý</a><a class="btn ghost" href="san-pham.html">Xem danh mục sản phẩm</a></div>
    </div>
    <div class="hero-shelf" aria-hidden="true">
      <img class="s1" src="${A}/products/pure-chocolate-2000.png" alt="">
      <img class="s2" src="${A}/products/iso-cookies-1816.png" alt="">
      <img class="s3" src="${A}/products/clear-mango-400.png" alt="">
    </div>
  </div>
  <div class="wrap">${h.video()}</div>
</div>
${h.section(h.head('Đường đi của một hộp hàng chính ngạch', 'Chọn từng chặng để xem Vilavi làm gì ở đó.', 'hanh-trinh') + `
  <div class="route" data-route>
    <ol>${D.journey.map(([t], i) => `<li><button type="button" data-step="${i}" aria-pressed="${!i}"><i></i><b>${t}</b></button></li>`).join('')}</ol>
    <div class="route-detail" aria-live="polite">${D.journey.map(([t, d], i) => `<div data-panel="${i}"${i ? ' hidden' : ''}><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>
  </div>`, 'journey')}
${h.section(h.head('Vì sao chọn Vilavi', 'Bốn điều đối tác cần để bán hàng lâu dài.') + h.featureList(D.reasons), 'alt')}
${h.section(h.head('Thương hiệu phân phối', 'Hai thương hiệu, hai nhịp chăm sóc: vận động và cân bằng.') + h.brandPanels())}
${h.section(h.head('Sản phẩm nổi bật', 'Những dòng dẫn đầu của danh mục.', 'noi-bat') + h.featured() + '<p class="after"><a class="btn line" href="san-pham.html#danh-muc">Xem toàn bộ sản phẩm</a></p>', 'alt')}
${h.section(h.head('Đối tác tiêu biểu', 'Logo đối tác được công bố khi có sự đồng ý.') + h.partners())}
${h.section(h.head('Cam kết và chứng nhận', 'Hồ sơ được đăng tải để đối tác kiểm tra.') + h.certs(), 'alt')}
${h.coop()}`;
  }
};
