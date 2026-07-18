import "./cardImage.css";
import equilibriumImage from "../../assets/image-equilibrium.jpg";

export default function CardImage() {
  return (
    <div className="card__image">
      <img src={equilibriumImage} alt="Equilibrium" />
    </div>
  );
}
