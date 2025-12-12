var jsondata = { "beer": "beerGood", "price": "photo" };
let beer;
let beerGood;
let price;
let photo;
$("#btn").click(function () {
    beer = $("#beer").val();
    beer = $("#beerGood").val();
    beer = $("#price").val();
    beer = $("#photo").val();
    console.log(beer);
});
var settings = {
    "async": true,
    "crossDomain": true,
    "url": "https://mycmxs-60dd.restdb.io/rest/beer",
    "method": "POST",
    "headers": {
        "content-type": "application/json",
        "x-apikey": "693c2b381c64b979b0dde70a",
        "cache-control": "no-cache"
    },
    "processData": false,
    "data": JSON.stringify(jsondata)
}

$.ajax(settings).done(function (response) {
    console.log(response);
    post(response);
});

function post() {

}