document.addEventListener('DOMContentLoaded', () => {
  const input = document.querySelector('#site-search');
  if (!input) return;
  const results = document.querySelector('#search-results');
  const status = document.querySelector('#search-status');
  const items = [...results.children].filter(el => el.matches('article'));
  const update = () => {
    const query = input.value.trim().toLocaleLowerCase('th');
    let visible = 0;
    items.forEach(item => {
      const match = item.textContent.toLocaleLowerCase('th').includes(query);
      item.hidden = !match;
      if (match) visible++;
    });
    status.textContent = query ? `พบ ${visible} รายการจาก ${items.length} รายการ` : `แสดงทั้งหมด ${items.length} รายการ`;
    let empty = results.querySelector('.empty-result');
    if (!visible) {
      if (!empty) {
        empty = document.createElement('p');
        empty.className = 'empty-result';
        empty.setAttribute('role', 'status');
        empty.textContent = 'ไม่พบข้อมูลที่ตรงกับคำค้น ลองใช้คำอื่นดูนะ';
        results.append(empty);
      }
    } else if (empty) empty.remove();
  };
  input.addEventListener('input', update);
  update();
});
