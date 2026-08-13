import WebImage from '../../assets/images/icon-dev.svg'
import MobileImage from '../../assets/images/icon-app.svg'
import PhotoImage from '../../assets/images/icon-photo.svg'
import UIUXImage from '../../assets/images/icon-design.svg'
import ServiceCard from '../../components/cards/ServiceCard'
import Ava1 from '../../assets/images/avatar-1.png'
import Ava2 from '../../assets/images/avatar-2.png'
import Ava3 from '../../assets/images/avatar-3.png'
import Ava4 from '../../assets/images/avatar-4.png'
import TestimonialCard from '../../components/cards/TestimonialCard'
import Logo1 from '../../assets/images/logo-1-color.png'
import Logo2 from '../../assets/images/logo-2-color.png'
import Logo3 from '../../assets/images/logo-3-color.png'
import Logo4 from '../../assets/images/logo-4-color.png'
import Logo5 from '../../assets/images/logo-5-color.png'
import Logo6 from '../../assets/images/logo-6-color.png'

import Logo from '../../components/logo/Logo'

export default function About() {
  const Service = [{
    image:WebImage,
    title:'Web Developement',
    description:'High-quality development of sites at the professional level.'
  },{
 image:MobileImage,
    title:'Mobile App',
    description:'High-quality development of sites at the professional level.'
  
  },{
 image:PhotoImage,
    title:'Web Developement',
    description:'High-quality development of sites at the professional level.'
  
  },{
 image:UIUXImage,
    title:'Web Developement',
    description:'High-quality development of sites at the professional level.'
  
  }]

 const testimonials = [{
    img: Ava1,
    name: "Daniel lewis",
    tdes: "Richard was hired to create a corporate identity. We were very pleased with the work done."
  }, {
    img: Ava2,
    name: "John Doe",
    tdes: "John Doe provided excellent service and delivered beyond our expectations."
  }, {
    img: Ava3,
    name: "Jane Smith",
    tdes: "Jane Smith's expertise in UI/UX design significantly improved our user experience."
  }, {
    img: Ava4,
    name: "Bob Johnson",
    tdes: "Bob Johnson's mobile app development skills helped us launch a successful product."
  }];

  const clientLogo = [Logo1,Logo2,Logo3,Logo4,Logo5,Logo6]
  return (
    <article className="about  active" data-page="about">

        <header>
          <h2 className="h2 article-title" style={{textAlign:'left'}}>My Profile</h2>
        </header>

        <section className="about-text">
          <p>
            I'm Creative Director and UI/UX Designer from Sydney, Australia, working in web development and print media.
            I enjoy
            turning complex problems into simple, beautiful and intuitive designs.
          </p>

          <p>
            My job is to build your website so that it is functional and user-friendly but at the same time attractive.
            Moreover, I
            add personal touch to your product and make sure that is eye-catching and easy to use. My aim is to bring
            across your
            message and identity in the most creative way. I created web design for many famous brand companies.
          </p>
        </section>


        {/* <!--
          - service
        --> */}

        <section className="service">

          <h3 className="h3 service-title">What i'm doing</h3>

          <ul className="service-list">


          {
            Service.map((item, index) => {
              return<ServiceCard key={index} image={item.image} title={item.title} description={item.description}/>  
            })
          }
          


          </ul>

        </section>


        {/* <!--
          - testimonials
        --> */}

        <section className="testimonials">

          <h3 className="h3 testimonials-title">Testimonials</h3>

          <ul className="testimonials-list has-scrollbar">


          {
            testimonials.map((item, index)=>{
              return<TestimonialCard key={index} img={item.img} name={item.name} tdes={item.tdes}/>
            })
          }


        

          </ul>

        </section>


        {/* <!--
          - testimonials modal
        --> */}

        <div className="modal-container" data-modal-container>

          <div className="overlay" data-overlay></div>

          <section className="testimonials-modal">

            <button className="modal-close-btn" data-modal-close-btn>
              <ion-icon name="close-outline"></ion-icon>
            </button>

            <div className="modal-img-wrapper">
              <figure className="modal-avatar-box">
                <img src="./assets/images/avatar-1.png" alt="Daniel lewis" width="80" data-modal-img/>
              </figure>

              <img src="./assets/images/icon-quote.svg" alt="quote icon"/>
            </div>

            <div className="modal-content">

              <h4 className="h3 modal-title" data-modal-title>Daniel lewis</h4>

              <time datetime="2021-06-14">14 June, 2021</time>

              <div data-modal-text>
                <p>
                  Richard was hired to create a corporate identity. We were very pleased with the work done. She has a
                  lot of experience
                  and is very concerned about the needs of client. Lorem ipsum dolor sit amet, ullamcous cididt
                  consectetur adipiscing
                  elit, seds do et eiusmod tempor incididunt ut laborels dolore magnarels alia.
                </p>
              </div>

            </div>

          </section>

        </div>


        {/* <!--
          - clients
        --> */}

        <section className="clients">

          <h3 className="h3 clients-title">Clients</h3>

          <ul className="clients-list has-scrollbar">

            {
              clientLogo.map((logo, index)=>{
                return<Logo key={index} logo={logo}/>
              })
            }
            <li className="clients-item">
              <a href="#">
                <img src="./assets/images/logo-1-color.png" alt="client logo"/>
              </a>
            </li>

         

          </ul>

        </section>

      </article>

  )
}
