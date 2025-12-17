import img1 from "../assets/slide1.png";
import img2 from "../assets/slide2.png";
import img3 from "../assets/slide3.png";
import img4 from "../assets/slide4.png";
import img5 from "../assets/slide5.png";

export default function ImageCollage() {
  return (
    <section className="sarupt-collage">
      <div className="sarupt-collage-inner">

        <div className="collage-item pos-1">
          <img src={img1} alt="" />
        </div>

        <div className="collage-item pos-2">
          <img src={img2} alt="" />
        </div>

        <div className="collage-item pos-3 dark">
          <img src={img3} alt="" />
        </div>

        <div className="collage-item pos-4">
          <img src={img4} alt="" />
        </div>

        <div className="collage-item pos-5">
          <img src={img5} alt="" />
        </div>

      </div>
    </section>
  );
}
