/**
 * エラーチェック
 */
document.addEventListener('DOMContentLoaded', function () {
    var nInput = document.getElementById("kind");
    var nText = document.getElementsByName("message");
    var KindErr = document.getElementById("KindError");
    フォーム取得
    var form = document.querySelector("form");
    //送信時に入力チェック
    form.addEventListener('submit', function (event) {
        //エラーを初期化
        KindErr.textContent = "";
        // 入力チェック
        // if (nInput.checkVisibility){
        if (nInput.value === "") {
            KundErr.textContent = "どれか選択してください";
            event.preventDefault();
        }

        // テキストエリアの入力値を取得
        if (nText[0].Value === "") {
            // error.push("{nText}入力してください");
            KindErr.textContent = "お問い合わせ内容を入力してください";
        }
    });
});
