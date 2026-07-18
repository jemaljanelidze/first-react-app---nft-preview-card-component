import "./cardCreator.css";
import avatarImage from "../../assets/image-avatar.png";

export default function CardCreator() {
  return (
    <div className="card__creator">
      <img src={avatarImage} alt="Avatar" />
      <span>
        Creation of <span className="card__creator--name">Jules Wyvern</span>
      </span>
    </div>
  );
}
