import "./cardBody.css";
import ethereumImage from "../../assets/icon-ethereum.svg";
import clockImage from "../../assets/icon-clock.svg";

export default function CardBody() {
  return (
    <div className="card__body">
      <h1>Equilibrium #3429</h1>
      <p>Our Equilibrium collection promotes balance and calm.</p>
      <div className="card__price">
        <div className="card__price--eth">
          <img src={ethereumImage} alt="Ethereum" />
          <span>0.041 ETH</span>
        </div>
        <div className="card__price--days">
          <img src={clockImage} alt="Clock" />
          <span>3 days left</span>
        </div>
      </div>
    </div>
  );
}
