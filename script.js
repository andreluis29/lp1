const apiCall = async (url) => {
  const infoFromApi = await fetch(url);
  const result = await infoFromApi.json();
  return result;
}

const drawCard = async (url) => {
  const cards = await apiCall(url);
  return cards;
}

const showTable = async (cards, deckId) => {
  const div = document.createElement("div");
  const deck = document.createElement("div");
  deck.className = `${deckId}`;
  const cardInfo = await cards.cards.filter(({ image }) => {
    const imageCard = image;
    const card = document.createElement("img");
    card.className = "card";
    deck.appendChild(card);
    div.appendChild(deck);
    document.body.appendChild(div);
    card.src = `${imageCard}`;
    return {
       image
      }
  });
 
 
}

const shuffle = async (deckId) => {
  const shuffle = await apiCall(`https://deckofcardsapi.com/api/deck/${deckId}/shuffle/?deck_count=3`);
  const drawCardUrl = await  `https://deckofcardsapi.com/api/deck/${deckId}/draw/?count=3`;
  const draw = await drawCard(drawCardUrl);
  showTable(draw, deckId);
  return ;
}

const initiate1 = async() => {
    
  const drawCardUrl = await apiCall(`https://deckofcardsapi.com/api/deck/new/draw/?count=3`);
  return shuffle(drawCardUrl.deck_id);
}

const initiate2 = async() => {
    
 const drawCardUrl = await apiCall(`https://deckofcardsapi.com/api/deck/new/draw/?count=3`);
 console.log(drawCardUrl);
 return shuffle(drawCardUrl.deck_id);
}



