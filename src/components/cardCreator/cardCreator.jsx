import "./cardCreator.css";
import avatarImage from "../../assets/image-avatar.png";

export default function CardCreator() {
  return (
    <div className="card__creator">
      <img src={avatarImage} alt="Avatar" />
      <span>
        Creation of
        <a className="card__creator--name" href="#">
          Jules Wyvern
        </a>
      </span>
    </div>
  );
}
