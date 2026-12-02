// Phong cách 2: trẻ trung, nhiều màu. Điểm nhấn: sân khấu đổi màu theo hương vị.
module.exports = {
  dir: 'tre-trung', label: 'trẻ trung', css: 'fresh',
  fonts: 'https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;700&family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800&display=swap',
  home(h, { D, A, positioning, byId, href, esc }) {
    const pick = (id, i, bg, ink) => { const p = byId(id), x = p.variants[i]; return { name: p.name, flavor: x.flavor, size: x.size, img: `${A}/products/${x.img}.png`, url: href(p), bg, ink }; };
    const stage = [
      pick('iso-whey-clear', 0, '#ffb81f', '#2a1600'),
      pick('crush-bar', 0, '#b7dc3c', '#17260a'),
      pick('pure-whey', 2, '#ff6b6b', '#2b0710'),
      pick('iso-whey-zero', 0, '#2bb8ff', '#04193a'),
      { name: 'LunaVita Softgels', flavor: 'Bộ ba viên mềm', size: '30 viên', img: `${A}/lunavita/softgels.jpg`, url: href(byId('softgels')), bg: '#c9a2f2', ink: '#23103f', photo: true }
    ];
    const s = stage[0];
    return `
<div class="flavor" data-stage='${JSON.stringify(stage).replace(/'/g, '&#39;')}' style="--bg:${s.bg};--fg:${s.ink}">
  <div class="wrap flavor-grid">
    <div class="flavor-copy">
      <p class="positioning">${positioning}</p>
      <h1><span>${D.company.slogan[0]}</span><span>${D.company.slogan[1]}</span></h1>
      <div class="actions"><a class="btn solid" href="dang-ky.html">Đăng ký đại lý</a><a class="btn line" data-link href="${s.url}">Xem sản phẩm này</a></div>
    </div>
    <figure class="flavor-show"><div class="halo"></div><img data-shot src="${s.img}" alt="${esc(s.name)} ${esc(s.flavor)}"><figcaption data-caption aria-live="polite"><b>${s.name}</b> ${s.flavor}, ${s.size}</figcaption></figure>
  </div>
  <div class="wrap swatches" role="group" aria-label="Chọn hương vị">${stage.map((x, i) => `<button type="button" data-pick="${i}" aria-pressed="${!i}" style="--dot:${x.bg}"><i></i><span>${x.flavor}</span></button>`).join('')}</div>
</div>
${h.section(h.video(), 'film-sec')}
${h.section(h.head('Hai thương hiệu, hai nhịp sống', 'Tập hết mình ban ngày, chăm mình ban tối.') + h.brandPanels())}
${h.section(h.head('Sản phẩm chủ lực cho đợt mở bán', 'Dễ thử, dễ trưng bày, dễ giới thiệu.', 'noi-bat') + h.featured() + '<p class="after"><a class="btn solid" href="san-pham.html#danh-muc">Xem tất cả sản phẩm</a></p>', 'candy')}
${h.section(h.head('Vì sao chọn Vilavi', 'Bán vui, nhưng giấy tờ phải nghiêm túc.') + h.featureList(D.reasons), 'ink')}
${h.section(h.head('Hàng đi từ hãng đến kệ của bạn', 'Sáu chặng, chặng nào cũng rõ.') + h.stepList(D.journey))}
${h.section(h.head('Đối tác tiêu biểu', 'Chỗ này dành cho cửa hàng của bạn.') + h.partners(), 'alt')}
${h.section(h.head('Cam kết và chứng nhận', 'Hồ sơ được đăng tải để đối tác kiểm tra.') + h.certs())}
${h.coop()}`;
  }
};
