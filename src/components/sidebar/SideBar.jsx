import Logo from "../logo/Logo"
import MyAvatar from "../../assets/images/my-avatar.png"
import InfoTiles from "../infotiles/InfoTiles";
export default function SideBar() {
  const contactList = [
    {
      icon: "mail-outline",
      title: "Email",
      link: "mailto:ranashahidikram7@gmail.com",
      value: "ranashahidikram7@gmail.com"
    },
    {
      icon: "phone-portrait-outline",
      title: "Phone",
      link: "tel:+12133522795",
      value: "+92 (300) 9698905"
    },
    {
      icon: "calendar-outline",
      title: "Birthday",
      link: "#",
      value: "May 01, 1984"
    },
    {
      icon: "location-outline",
      title: "Location",
      link: "#",
      value: "Dosehra Ground, Sahiwal, Pakistan"
    } 
  ];
  return (
    <aside className="sidebar" data-sidebar>

      <div className="sidebar-info">

        <figure className="avatar-box" style={{height:'80px'}}>
        <Logo logo={MyAvatar} />
          {/* <img src="./assets/images/my-avatar.png" alt="Richard hanrick" width="80"/> */}
        </figure>

        <div className="info-content">
          <h1 className="name" title="Rana Shahid">Rana Shahid Ikram</h1>

          <p className="title">Web developer</p>
        </div>

        <button className="info_more-btn" data-sidebar-btn>
          <span>Show Contacts</span>

          <ion-icon name="chevron-down"></ion-icon>
        </button>

      </div>

      <div className="sidebar-info_more">

        <div className="separator"></div>

        <ul className="contacts-list">

        {
          contactList.map((contact, index)=>{
            return <InfoTiles key={index} contact={contact}/>
          })
        }
    
          {/* <li className="contact-item">

            <div className="icon-box">
              <ion-icon name="mail-outline"></ion-icon>
            </div>

            <div className="contact-info">
              <p className="contact-title">Email</p>

              <a href="mailto:richard@example.com" className="contact-link">richard@example.com</a>
            </div>

          </li>

          <li className="contact-item">

            <div className="icon-box">
              <ion-icon name="phone-portrait-outline"></ion-icon>
            </div>

            <div className="contact-info">
              <p className="contact-title">Phone</p>

              <a href="tel:+12133522795" className="contact-link">+1 (213) 352-2795</a>
            </div>

          </li>

          <li className="contact-item">

            <div className="icon-box">
              <ion-icon name="calendar-outline"></ion-icon>
            </div>

            <div className="contact-info">
              <p className="contact-title">Birthday</p>

              <time datetime="1982-06-23">June 23, 1982</time>
            </div>

          </li>

          <li className="contact-item">

            <div className="icon-box">
              <ion-icon name="location-outline"></ion-icon>
            </div>

            <div className="contact-info">
              <p className="contact-title">Location</p>

              <address>Sacramento, California, USA</address>
            </div>

          </li> */}

        </ul>

        <div className="separator"></div>

        <ul className="social-list">

          <li className="social-item">
            <a href="#" className="social-link">
              <ion-icon className = "socials-icons" name="logo-facebook"></ion-icon>
            </a>
          </li>

          <li className="social-item">
            <a href="#" className="social-link">
              <ion-icon className = "socials-icons" name="logo-twitter"></ion-icon>
            </a>
          </li>

          <li className="social-item">
            <a href="#" className="social-link">
              <ion-icon className = "socials-icons" name="logo-instagram"></ion-icon>
            </a>
          </li>

        </ul>

      </div>

    </aside>
  )
}
