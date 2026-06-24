import ResumeItems from "../resume-items/ResumeItems"

export default function ResumeSection(props) {
  return (
       <section className="timeline">

          <div className="title-wrapper">
            <div className="icon-box">
              <ion-icon name="book-outline"></ion-icon>
            </div>

            <h3 className="h3">{props.title}</h3>
          </div>

          <ol className="timeline-list">

          {
            props.items.map((item, index) => {
              return<ResumeItems key={index} title={item.title} year={item.year} description={item.description}/>
            })
          }

            {/* <li className="timeline-item">

              <h4 className="h4 timeline-item-title">University school of the arts</h4>

              <span>2007 — 2008</span>

              <p className="timeline-text">
                Nemo enims ipsam voluptatem, blanditiis praesentium voluptum delenit atque corrupti, quos dolores et
                quas molestias
                exceptur.
              </p>

            </li>

            <li className="timeline-item">

              <h4 className="h4 timeline-item-title">New york academy of art</h4>

              <span>2006 — 2007</span>

              <p className="timeline-text">
                Ratione voluptatem sequi nesciunt, facere quisquams facere menda ossimus, omnis voluptas assumenda est
                omnis..
              </p>

            </li>

            <li className="timeline-item">

              <h4 className="h4 timeline-item-title">High school of art and design</h4>

              <span>2002 — 2004</span>

              <p className="timeline-text">
                Duis aute irure dolor in reprehenderit in voluptate, quila voluptas mag odit aut fugit, sed consequuntur
                magni dolores
                eos.
              </p>

            </li> */}

          </ol>

        </section>
  )
}
