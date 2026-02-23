import type { card } from "../../inerface&types/typesCards";
import Card from "./Card";
// import "./css/Listing.module.css";

interface Props {
  items: card[];
}

const Listing = ({ items }: Props) => {
  return (
    <div className="product-grid">
      {items.map((item) => (
        <Card key={item.listing_id} item={item} />
      ))}
    </div>
  )
};

export default Listing;