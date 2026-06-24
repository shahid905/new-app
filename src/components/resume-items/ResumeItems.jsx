
export default function ResumeItems(props) {
  return (
    <li className="timeline-item">

              <h4 className="h4 timeline-item-title">{props.title}</h4>

              <span>{props.year}</span>

              <p className="timeline-text">
                {props.description}
              </p>

            </li>
  )
}
