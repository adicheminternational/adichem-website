import { formatPrice } from "../lib/format-price";
import "./Price.css";

type PriceProps = {
  price: number;
  compareAt?: number;
};

export function Price({ price, compareAt }: PriceProps) {
  return (
    <div className="ui-price">
      {typeof compareAt === "number" && compareAt > price ? (
        <span className="ui-price__compare">{formatPrice(compareAt)}</span>
      ) : null}
      <span className="ui-price__current">{formatPrice(price)}</span>
    </div>
  );
}
