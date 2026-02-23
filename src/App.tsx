
import './App.css'
import "./components/Listing/css/Listing.css";
import data from './data/data.json'

import Listing from './components/Listing/Listing'
import type { card } from "./inerface&types/typesCards";


const cardsList: card[] = data

  .filter(item => item.state === "active")
  .map((item) => {
    const imgUrl = item.MainImage?.url_570xN || "";
    return {
      listing_id: Number(item.listing_id),
      url: String(item.url),
      MainImage: {
        url_570xN: String(imgUrl),
      },
      title: String(item.title).trim(),
      currency_code: String(item.currency_code),
      price: String(item.price),
      quantity: Number(item.quantity),
      state: "active",
    };
  })

function App() {

  cardsList.forEach(item => {
    console.log(item);
  });
  return (
    <>
      <div className="product-wrp">
        <Listing items={cardsList} />
      </div>
    </>
  )
}

export default App;
