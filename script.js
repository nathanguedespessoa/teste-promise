let symbols = ['PETR4', 'MGLU3', 'VALE3', 'ITUB4'];
const url = 'https://brapi.dev/api/quote/';

let requests = symbols.map(symbol => fetch(`${url}${symbol}`));

Promise.all(requests)
    .then(responses => responses)
    .then(responses => Promise.all(responses.map(r => r.json())))
    .then(stocks => stocks.forEach(stock => renderInfos(stock)));


function renderInfos(stock) {
    let card = document.createElement('div');
    card.classList.add('card');
    card.style.width = '18rem';

    // img
    let img = document.createElement('img');
    img.src = stock['results'][0].logourl;
    img.classList.add('card-img-top');
    card.appendChild(img);

    let body_card = document.createElement('div');
    body_card.classList.add('card-body');

    // name
    let name = document.createElement('h5');
    name.textContent = stock['results'][0].shortName;
    name.classList.add('card-title');
    card.appendChild(name);

    // price
    let price = document.createElement('p');
    price.textContent = `R$ ${stock['results'][0].regularMarketPrice}`;
    price.classList.add('card-title');
    card.appendChild(price);


    document.body.appendChild(card);
}