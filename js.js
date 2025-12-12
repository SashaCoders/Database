let main = document.getElementById("main");
var settings = {
    "async": true,
    "crossDomain": true,
    "url": "https://mycmxs-60dd.restdb.io/rest/beer",
    "method": "GET",
    "headers": {
        "content-type": "application/json",
        "x-apikey": "693c2b381c64b979b0dde70a",
        "cache-control": "no-cache"
    }
}

$.ajax(settings).done(function (response) {
    console.log(response);
    draw(response);
});


function draw(person) {
    const $conteiner = $("#main");
    $conteiner.empty();

    const items = Array.isArray(person) ? person : [person];
    items.forEach(item => {
        const $personCard = $(`

            <div class="person-card">
          <h2>name: ${item.beer}</h2>
          <p>surname: ${item.beerGood}</p>
          <p>balance: ${item.photo}</p>
        </div>

    `);
        $conteiner.append($personCard);
    });
}