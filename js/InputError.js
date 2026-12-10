// エラーチェック
document.addEventListener('DOMContentLoaded',function(){
    var nInput = document.getElementById("kind");
    var nText =document.getElementsByName("message");
    var KindErr = document.getElementById("KindError");
    // テキストエリアの入力値を取得
    if(nText[0].Value===""){
        // error.push("{nText}入力してください");
        KindErr.textContent = "お問い合わせ内容を入力してください";
    }
});
