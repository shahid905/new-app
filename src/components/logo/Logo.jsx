
export default function Logo(props) {
  return (
    <li className="clients-item">
              <a href="#">
                <img src={props.logo} className="clients-img" title="client logo"/>
              </a>
            </li>
  )
}
