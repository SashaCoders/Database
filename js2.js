var settings = {
    async: true,
    crossDomain: true,
    url: "https://mycmxs-60dd.restdb.io/rest/beer",
    method: "POST",
    headers: {
        "Content-Type": "application/json",
        "x-apikey": "693c2b381c64b979b0dde70a"
    },
    data: null
};

$("#btn").click(function () {

    let beer = $("#beer").val();
    let beerGood = $("#beerGood").val();
    let price = Number($("#price").val());
    let photo = $("#photo").val();

    let jsondata = {
        beer: beer,
        beerGood: beerGood,
        photo: photo,
        price: price
    };

    console.log(jsondata);

    // 🔥 ОНОВЛЮЄМО data ПЕРЕД POST
    settings.data = JSON.stringify(jsondata);

    $.ajax(settings)
        .done(function (response) {
            console.log("OK:", response);
        })
        .fail(function (err) {
            console.error("ERROR:", err.responseText);
        });

});





function post() {

}