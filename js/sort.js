// 価格順ソート
const sortPrice = document.getElementById('sortPrice');

sortPrice.addEventListener('change',()=>{
    //メニュー取得
    const sections = document.querySelectorAll('section');

    sections.forEach(section =>{
        //メニュー一覧を取得
        const items = Array.from(section.querySelectorAll);
        section.forEach(section=>{
            //メニュー一覧を取得
            const items = Array.from(section.querySelectorAll('.menu-item'));
        })

    });
})
