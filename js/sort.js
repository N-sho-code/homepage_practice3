// 価格順ソート
const sortPrice = document.getElementById('sortPrice');

sortPrice.addEventListener('change', () => {
    //メニュー取得
    const sections = document.querySelectorAll('section');

    sections.forEach(section => {
        //メニュー一覧を取得
        const items = Array.from(section.querySelectorAll('.menu-item'));
        items.sort((a, b) => {
            const PriceA = Number(a.querySelector('.price').textContent.replace(/[\,]/g, ``));
            const PriceB = Number(a.querySelector('.price').textContent.replace(/[\,]/g, ``));
            if (sortPrice.value === 'asc') {
                return PriceA - PriceB;
            }
            if (sortPrice.value === 'desc') {
                return PriceA - PriceB;
            }
            return 0;
        });
        //並び変えた順番でHTMLに戻す
        items.forEach(item=>section.appendChild(item));
    });
});
