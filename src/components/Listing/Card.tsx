import type { card } from "../../inerface&types/typesCards";

// карточка товара 
const Card = ({ item }: { item: card }) => {

  // краткое описание  
  const title = item.title.length < 50 ? item.title : item.title.slice(0, 47) + "...";

  // цена
  const viewPrice = (): string => {
    const price = parseFloat(item.price).toFixed(2);
    const cad = item.currency_code;

    switch (cad) {
      case "USD":
        return `$${price}`;
      case "EUR":
        return `€${price}`;
      case "GBP":
        return `£${price}`;
      default:
        return `${cad} ${price}`;
    };
  };

  // Остаткок 
  const stockClass = (): string => {
    const stock = item.quantity;
    if (stock <= 10) {
      return "stock-low";
    } else if (stock <= 20) {
      return "stock-medium";
    } else {
      return "stock-high";
    }
  };

  return (
    <div className="product-card" key={item.listing_id}>
      <img src={item.MainImage.url_570xN} alt={title} className="product-image" />
      <div className="info">
        <h3 className="title">{title}</h3>
        <div className="price-wrp">
          <div className="price">{viewPrice()}</div>
          <span className={`stock ${stockClass()}`}> {item.quantity} left</span>
        </div>
      </div>
    </div>
  );
};

export default Card;

