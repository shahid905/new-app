
export default function LoadingBar(props) {
  return (
    <li className="skills-item">

            <div className="title-wrapper">
              <h5 className="h5">{props.title}</h5>
              <data value={props.value}>{`${props.value}%`}</data>
            </div>

            <div className="skill-progress-bg">
              <div className="skill-progress-fill" style={{ width: `${props.value}%` }}></div>
            </div>

          </li>
  )
}
