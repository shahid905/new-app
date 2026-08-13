import Img1 from "../../assets/images/project-1.jpg"
import Img2 from "../../assets/images/project-2.png"
import Img3 from "../../assets/images/project-3.jpg"  
import Img4 from "../../assets/images/project-4.png"
import Img5 from "../../assets/images/project-5.png"
import Img6 from "../../assets/images/project-6.png"
import Img7 from "../../assets/images/project-7.png"
import Img8 from "../../assets/images/project-8.jpg"
import Img9 from "../../assets/images/project-9.png"
import PortfolioCard from "../../components/cards/PortfolioCard"
export default function Portfolio() {
 const projects = [
    {
      image: Img1,
      title: "Finance",
      category: "Web development",
    },
    {
      image: Img2,
      title: "Orizon",
      category: "Web development",
    },
    {
      image: Img3, 
      title: "Fundo",
      category: "Web design",
    },
    {
      image: Img4,
      title: "Brawlhalla",
      category: "Applications",
    },
    {
      image: Img5,
      title: "DSM.",
      category: "Web design",
    },
    {
      image: Img6,
      title: "MetaSpark",
      category: "Web design",
    },
    {
      image: Img7,
      title: "Summary",
      category: "Web development",
    },
    {
      image: Img8,
      title: "Task Manager",
      category: "Applications",
    },  
    {
      image: Img9,
      title: "Arrival",
      category: "Web development",
    },
  ];
  return (
    <article className="portfolio active" data-page="portfolio">

        <header>
          <h2 className="h2 article-title" style={{textAlign:"left"}}>Portfolio</h2>
        </header>

        <section className="projects">

          <ul className="filter-list">

            <li className="filter-item">
              <button className="active" data-filter-btn>All</button>
            </li>

            <li className="filter-item">
              <button data-filter-btn>Web design</button>
            </li>

            <li className="filter-item">
              <button data-filter-btn>Applications</button>
            </li>

            <li className="filter-item">
              <button data-filter-btn>Web development</button>
            </li>

          </ul>

          <div className="filter-select-box">

            <button className="filter-select" data-select>

              <div className="select-value" data-selecct-value>Select category</div>

              <div className="select-icon">
                <ion-icon name="chevron-down"></ion-icon>
              </div>

            </button>

            <ul className="select-list">

              <li className="select-item">
                <button data-select-item>All</button>
              </li>

              <li className="select-item">
                <button data-select-item>Web design</button>
              </li>

              <li className="select-item">
                <button data-select-item>Applications</button>
              </li>

              <li className="select-item">
                <button data-select-item>Web development</button>
              </li>

            </ul>

          </div>

          <ul className="project-list">

            {
              projects.map((item, index) =>{
                return<PortfolioCard key={index} image={item.image} title={item.title} category={item.category}/>
              })
            }

            {/* <li className="project-item  active" data-filter-item data-category="web development">
              <a href="#">

                <figure className="project-img">
                  <div className="project-item-icon-box">
                    <ion-icon name="eye-outline"></ion-icon>
                  </div>

                  <img src="./assets/images/project-1.jpg" alt="finance" loading="lazy"/>
                </figure>

                <h3 className="project-title">Finance</h3>

                <p className="project-category">Web development</p>

              </a>
            </li>

            <li className="project-item  active" data-filter-item data-category="web development">
              <a href="#">

                <figure className="project-img">
                  <div className="project-item-icon-box">
                    <ion-icon name="eye-outline"></ion-icon>
                  </div>

                  <img src="./assets/images/project-2.png" alt="orizon" loading="lazy"/>
                </figure>

                <h3 className="project-title">Orizon</h3>

                <p className="project-category">Web development</p>

              </a>
            </li>

            <li className="project-item  active" data-filter-item data-category="web design">
              <a href="#">

                <figure className="project-img">
                  <div className="project-item-icon-box">
                    <ion-icon name="eye-outline"></ion-icon>
                  </div>

                  <img src="./assets/images/project-3.jpg" alt="fundo" loading="lazy"/>
                </figure>

                <h3 className="project-title">Fundo</h3>

                <p className="project-category">Web design</p>

              </a>
            </li>

            <li className="project-item  active" data-filter-item data-category="applications">
              <a href="#">

                <figure className="project-img">
                  <div className="project-item-icon-box">
                    <ion-icon name="eye-outline"></ion-icon>
                  </div>

                  <img src="./assets/images/project-4.png" alt="brawlhalla" loading="lazy"/>
                </figure>

                <h3 className="project-title">Brawlhalla</h3>

                <p className="project-category">Applications</p>

              </a>
            </li>

            <li className="project-item  active" data-filter-item data-category="web design">
              <a href="#">

                <figure className="project-img">
                  <div className="project-item-icon-box">
                    <ion-icon name="eye-outline"></ion-icon>
                  </div>

                  <img src="./assets/images/project-5.png" alt="dsm." loading="lazy"/>
                </figure>

                <h3 className="project-title">DSM.</h3>

                <p className="project-category">Web design</p>

              </a>
            </li>

            <li className="project-item  active" data-filter-item data-category="web design">
              <a href="#">

                <figure className="project-img">
                  <div className="project-item-icon-box">
                    <ion-icon name="eye-outline"></ion-icon>
                  </div>

                  <img src="./assets/images/project-6.png" alt="metaspark" loading="lazy"/>
                </figure>

                <h3 className="project-title">MetaSpark</h3>

                <p className="project-category">Web design</p>

              </a>
            </li>

            <li className="project-item  active" data-filter-item data-category="web development">
              <a href="#">

                <figure className="project-img">
                  <div className="project-item-icon-box">
                    <ion-icon name="eye-outline"></ion-icon>
                  </div>

                  <img src="./assets/images/project-7.png" alt="summary" loading="lazy"/>
                </figure>

                <h3 className="project-title">Summary</h3>

                <p className="project-category">Web development</p>

              </a>
            </li>

            <li className="project-item  active" data-filter-item data-category="applications">
              <a href="#">

                <figure className="project-img">
                  <div className="project-item-icon-box">
                    <ion-icon name="eye-outline"></ion-icon>
                  </div>

                  <img src="./assets/images/project-8.jpg" alt="task manager" loading="lazy"/>
                </figure>

                <h3 className="project-title">Task Manager</h3>

                <p className="project-category">Applications</p>

              </a>
            </li>

            <li className="project-item  active" data-filter-item data-category="web development">
              <a href="#">

                <figure className="project-img">
                  <div className="project-item-icon-box">
                    <ion-icon name="eye-outline"></ion-icon>
                  </div>

                  <img src="./assets/images/project-9.png" alt="arrival" loading="lazy"/>
                </figure>

                <h3 className="project-title">Arrival</h3>

                <p className="project-category">Web development</p>

              </a>
            </li> */}

          </ul>

        </section>

      </article>
  )
}
