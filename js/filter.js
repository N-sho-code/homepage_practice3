// フィルター機能
document.addEventListener('DOMContentLoaded', function () {
    const checkboxes = document.querySelectorAll('#filter input[type="checkbox"]');
    const items = document.querySelectorAll('.menu-item');

    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', () => {
            const selected = Array.from(checkboxes)
                .filter(cb => cb.checked)
                .map(cb => cb.value);

            items.forEach(item => {
                const category = item.dataset.category;
                item.style.display = selected.includes(category) ? 'block' : 'none';
            });
        });
    });
});

// sort機能
// 価格順ソート
const sortPrice = document.getElementById('sortPrice');
const menuList = document.getElementById('menuList');

//最初のメニュー欄を保存
const originalItems = Array.from(menuList.querySelectorAll('.menu-item'));

sortPrice.addEventListener('change', () => {

    // 全メニューをコピーして取得
    const items = originalItems.slice();

    //価格順にソート
    items.sort((a, b) => {
        const PriceA = Number(a.querySelector('.price').textContent.replace(/\D/g, ''));
        const PriceB = Number(b.querySelector('.price').textContent.replace(/\D/g, ''));

        if (sortPrice.value === 'asc') {
            return PriceA - PriceB;
        }
        if (sortPrice.value === 'desc') {
            return PriceB - PriceA;
        }
        return 0;
    });
    //並び変えた順番でHTMLに戻す
    items.forEach(item => menuList.appendChild(item));
    // カテゴリー見出しを非表示
    menuList.classList.add('is-sorted');
});
