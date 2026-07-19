import "./cardImage.css";
import equilibriumImage from "../../assets/image-equilibrium.jpg";
import iconView from "../../assets/icon-view.svg";

export default function CardImage() {
  return (
    <div className="card__image">
      <div className="card__image--overlay"></div>
      <img
        className="card__image--equilibrium"
        src={equilibriumImage}
        alt="Equilibrium"
      />
      <img className="card__image--view" src={iconView} alt="View" />
    </div>
  );
}
