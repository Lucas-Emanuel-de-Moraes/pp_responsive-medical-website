'use client'

import Image from "next/image"
import { useEffect, useState } from "react"
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import HomeImage from "@/assets/home-img.png"
import ServiceImage1 from "@/assets/service-img-1.svg"
import ServiceImage2 from "@/assets/service-img-2.svg"
import ServiceImage3 from "@/assets/service-img-3.svg"
import Menu1 from "@/assets/menu-1.png"
import Menu2 from "@/assets/menu-2.png"
import Menu3 from "@/assets/menu-3.png"
import Menu4 from "@/assets/menu-4.png"
import Menu5 from "@/assets/menu-5.png"
import Menu6 from "@/assets/menu-6.png"
import Menu7 from "@/assets/menu-7.png"
import Menu8 from "@/assets/menu-8.png"
import Menu9 from "@/assets/menu-9.png"
import Menu10 from "@/assets/menu-10.png"
import Review from "@/assets/review-img.png"
import Review1 from "@/assets/reviews-img-1.png"
import Review2 from "@/assets/reviews-img-2.png"
import Review3 from "@/assets/reviews-img-3.png"
import AppImg from "@/assets/app-img.png"
import MapImg from "@/assets/map-img.png"
import "swiper/css";
import "swiper/css/pagination";

export default function Home() {
  const [showMenu, setShowMenu] = useState<boolean>(false)
  const [isScrolled, setIsScrolled] = useState<boolean>(false)
  const [darkTheme, setDarkTheme] = useState<boolean>(true)
  const [scrollUp, setScrollUp] = useState<boolean>(false)
  const [activeLink, setActiveLink] = useState<string>("")
  
  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("section[id]")
    const handleScroll = () => setIsScrolled(window.scrollY >= 50)
    const handleScrollUp = () => setScrollUp(window.scrollY >= 350)
    const scrollActive = () => {
      sections.forEach((current) => {
        if (window.scrollY > (current.offsetTop - 58) && window.scrollY <= (current.offsetTop - 58) + current.offsetHeight) {
          setActiveLink(current.id)
        }
      })
    }

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("scroll", handleScrollUp);
    window.addEventListener("scroll", scrollActive);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("scroll", handleScrollUp);
      window.removeEventListener("scroll", scrollActive);
    }
  }, [])

  useEffect(() => {
    const handleTheme = () => document.body.classList[darkTheme ? "add" : "remove"]("dark-theme")
    return () => handleTheme()
  }, [darkTheme])

  useEffect(() => {
    import("scrollreveal").then((ScrollReveal) => {
      const sr = ScrollReveal.default({origin: "top", distance: "60px", duration: 2000 })
      sr.reveal(".home__title, .home__description, .home__data .button", { interval: 100 })
      sr.reveal(".home__image", { delay: 900 })
      sr.reveal(".home__phone", { origin: "left", delay: 1500 })
      sr.reveal(".home__comment", { origin: "right", delay: 1800 })
      sr.reveal(".home__social", { origin: "bottom", delay: 2100 })
      sr.reveal(".service__card, .service__title, .service__description", { interval: 100 })
      sr.reveal(".menu__card", { interval: 100 })
      sr.reveal(".reviews__content", { origin: "right" })
      sr.reveal(".reviews__image", { origin: "left", delay: 600 })
      sr.reveal(".app .section__subtitle, .app .section__title, .app__description, .app .button", { interval: 100 })
      sr.reveal(".app__image", { origin: "bottom", delay: 900 })
      sr.reveal(".map__area", { origin: "right" })
      sr.reveal(".map__card", { origin: "left", delay: 600 })
      sr.reveal(".footer__data, .footer__content div", { interval: 100 })
    })
  }, [])

  return (
    <>
      <header className={`header ${isScrolled ? "shadow-header" : ""}`} id="header">
          <nav className="nav container">
            <a href="#" className="nav__logo">
              <i className="ri-bowl-fill"></i> <span>Food Lover</span>
            </a>
            <div className={`nav__menu ${showMenu ? "show-menu" : ""}`} id="nav-menu">
              <ul className="nav__list">
                {[
                  { title: "Home", path: "#home" },
                  { title: "Menu", path: "#menu" },
                  { title: "Reviews", path: "#reviews" },
                  { title: "Our App", path: "#app" },
                  { title: "Find Us", path: "#map" },
                ].map((item, i) => (
                  <li key={i} onClick={() => setShowMenu(false)}>
                    <a href={item.path} className={`nav__link ${item.path.includes(activeLink) ? "active-link" : ""}`}>{item.title}</a>
                  </li>
                ))}
              </ul>
              <i 
                className={`${darkTheme ? "ri-sun-fill" : "ri-moon-fill"} nav__theme`} 
                id="theme-button"
                onClick={() => setDarkTheme(d => !d)}
              ></i>
            </div>
            <div 
              className="nav__toggle" id="nav-toggle" 
              onClick={() => setShowMenu(s => !s)}
            >
              <i className="ri-menu-5-fill"></i>
            </div>
          </nav>
      </header>
      <main className="main">
        <section className="home section" id="home">
          <div className="home__container container grid">
            <div className="home__data">
              <div>
                <h1 className="home__title">
                  Enjoy Your Delicious <span>Food</span>
                </h1>
                <p className="home__description">
                  We&apos;ll delight your stomach with a variety of delicious
                  home-delivered food, delivered quickly and without delay.
                </p>
                <a href="#menu" className="button">Order Now</a>
              </div>
              <div className="home__social">
                {[
                  { icon: "ri-messenger-fill", link: "https://m.me/bedimcode" },
                  { icon: "ri-instagram-fill", link: "https://www.instagram.com/bedimcode/" },
                  { icon: "ri-whatsapp-fill", link: "https://api.whatsapp.com/send?phone=51123456789&text=Hello, more information!" },
                  { icon: "ri-telegram-fill", link: "https://web.telegram.org/" },
                ].map((item, i) => (
                  <a key={i} href={item.link} target="_blank" className="home__link">
                    <i className={item.icon}></i>
                  </a>
                ))}
              </div>
            </div>
            <div className="home__image">
              <Image src={HomeImage} alt="image" className="home__img" />
              <div className="home__phone">
                <div className="home__icon">
                  <i className="ri-phone-fill"></i>
                </div>
                <address className="home__number">
                  Phone number:
                  <span>+321(00)123-45-67</span>
                </address>
              </div>
              <p className="home__comment">
                Fast delivery and friendly staff. The food was good 
                and very tasty 10/10.
              </p>
            </div>
          </div>
        </section>
        <section className="service section">
          <h4 className="section__subtitle">OUR SERVICE</h4>
          <h2 className="section__title">How Does It Work?</h2>
          <div className="service__container container grid">
            {[
              { image: ServiceImage1, title: "Easy To Order", sub: "You only need a few steps in ordering food." },
              { image: ServiceImage2, title: "Fastest Delivery", sub: "Always delivered on time and even faster." },
              { image: ServiceImage3, title: "Best Quality", sub: "Not only fast for us quality is also number one." },
            ].map((item, i) => (
              <div key={i} className="service__card">
                <Image src={item.image} alt="image" className="service__img" />
                <h3 className="service__title">{item.title}</h3>
                <p className="service__description">{item.sub}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="menu section" id="menu">
          <h4 className="section__subtitle">OUR MENU</h4>
          <h2 className="section__title">The Most Popular</h2>
          <div className="menu__container container grid">
            {[
              { name1: "Meat", name2: "Burger", amout: "240g", price: "$9.90", image: Menu1 },
              { name1: "Grill", name2: "Burger", amout: "240g", price: "$9.90", image: Menu2 },
              { name1: "Pepperoni", name2: "Pizza", amout: "700g", price: "$14.90", image: Menu3 },
              { name1: "Margherita", name2: "Pizza", amout: "700g", price: "$14.90", image: Menu4 },
              { name1: "Soda", name2: "Glass", amout: "250 ml", price: "$3.90", image: Menu5 },
              { name1: "Refreshing", name2: "Lemonade", amout: "250 ml", price: "$3.90", image: Menu6 },
              { name1: "Cheese", name2: "Potatoes", amout: "50g", price: "$2.90", image: Menu7 },
              { name1: "Spicy", name2: "Potatoes", amout: "50g", price: "$2.90", image: Menu8 },
              { name1: "Mixed", name2: "Salad", amout: "320g", price: "$4.90", image: Menu9 },
              { name1: "Healthy", name2: "Salad", amout: "320g", price: "$4.90", image: Menu10 },
            ].map((item, i) => (
              <article key={i} className="menu__card">
                <Image src={item.image} alt="imagem" className="menu__img" />
                <div>
                  <h3 className="menu__name">{item.name1}<br />{item.name2}</h3>
                  <p className="menu__amount">{item.amout}</p>
                  <h3 className="menu__price">{item.price}</h3>
                </div>
                <button className="menu__button">
                  <i className="ri-shopping-bag-3-fill"></i>
                </button>
              </article>
            ))}
          </div>
        </section>
        <section className="reviews section" id="reviews">
          <div className="reviews__container container grid">
            <div className="reiviews__content">
              <h4 className="section__subtitle">OUR REVIEWS</h4>
              <h2 className="section__title">What They Say?</h2>
              <Swiper
                modules={[Autoplay, Navigation]}
                loop={true}
                grabCursor={true}
                spaceBetween={24}
                autoplay={{ delay: 3000, disableOnInteraction: false }}
                navigation={{ addIcons: true }}
                className="reviews__swiper"
              >
                {[
                  { name: "Emy Hawkins", image: Review1 },
                  { name: "Aliz Doe", image: Review2 },
                  { name: "Anna Wlhix", image: Review3 },
                ].map((item, i) => (
                  <SwiperSlide key={i}>
                    <article className="reviews__card">
                      <div className="reviews__profile">
                        <Image src={item.image} alt="photo" className="reviews__photo" />
                        <div className="reviews__data">
                          <h3 className="reviews__name">{item.name}</h3>
                          <div className="reviews__rating">
                            <div className="reviews__stars">
                              <i className="ri-star-fill"></i>
                              <i className="ri-star-fill"></i>
                              <i className="ri-star-fill"></i>
                              <i className="ri-star-fill"></i>
                              <i className="ri-star-fill"></i>
                            </div>
                            <h3 className="reviews__number">5.0</h3>
                          </div>
                        </div>
                      </div>
                      <p className="reviews__comment">
                        Food is the best. Besides the many and delicious meals, 
                        the service is also very good, especially in the very fast 
                        delivery. I highly recommend food to you.
                      </p>
                    </article>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
            <div className="reviews__image">
              <Image src={Review} alt="review" className="reviews__img" />
            </div>
          </div>
        </section>
        <section className="app section" id="app">
          <div className="app__container container grid">
            <div className="app__data">
              <h4 className="section__subtitle">OUR APP</h4>
              <h2 className="section__title">Simple Way To <br /> Order Your Food</h2>
              <p className="app__descrition">
                Discover restaurants and food anywhere, anytime, and
                have your order delivered to your door quickly.
              </p>
              <a href="#" className="button">Get The App</a>
            </div>
            <div className="app__image">
              <Image src={AppImg} alt="image" className="app__img"/>
            </div>
          </div>
        </section>
        <section className="map section" id="map">
          <h4 className="section__subtitle">OUR LOCATION</h4>
          <h2 className="section__title">Find Us On The Map</h2>
          <div className="map__container container grid">
            <div className="map__area">
              <Image src={MapImg} alt="image" className="map__img"/>
              <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d249744.04473543452!2d-77.15258818206594!3d-12.026254178369966!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9105c5f619ee3ec7%3A0x14206cb9cc452e4a!2sLima%2C%20Peru!5e0!3m2!1spt-BR!2sbr!4v1765834369725!5m2!1spt-BR!2sbr" width="600" height="450" style={{ border: 0 }} loading="lazy"></iframe>
            </div>
            <div className="map__content grid">
              {[
                { icon: "ri-map-pin-2-fill", title: "Location", text1: "Lima - Sun City - Peru", text2: "Av. Moon #4321"},
                { icon: "ri-calendar-schedule-fill", title: "Schedule", text1: "Monday - Sunday", text2: "24/7"},
                { icon: "ri-phone-fill", title: "Phones", text1: "+321(00)123-45-67", text2: "+11-1234567"}
              ].map((item, i) => (
                <div key={i} className="map__card">
                  <h3 className="map__title">
                    <i className={item.icon}></i>
                    {item.title}
                  </h3>
                  <address className="map__info">
                    {item.text1} <br /> {item.text2}
                  </address>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="footer__container container grid">
          <div className="footer__data">
            <div className="footer__info">
              <a href="#" className="footer__logo">
                <i className="ri-bowl-fill"></i> <span>Food Lover</span>
              </a>
              <p className="footer__description">
                We will fill your tummy <br /> delicious food with fast delivery.
              </p>
            </div>
            <div className="footer__social">
              {[
                { link: "https://www.facebook.com/bedicode", icon: <i className="ri-facebook-circle-fill"></i> },
                { link: "https://www.instagram.com/bedicode", icon: <i className="ri-instagram-fill"></i> },
                { link: "https://www.x.com/bedicode", icon: <i className="ri-twitter-x-fill"></i> },
                { link: "https://www.youtube.com/@Bedicode", icon: <i className="ri-youtube-fill"></i> },
              ].map((item, i) => (
                <a key={i} href={item.link} target="_blank" className="footer__social-link">
                  {item.icon}
                </a>
              ))}
            </div>
          </div>
          <div className="footer__content grid">
            {[
              { title: "Company", class: "", arr: ['Why Food?', 'Partner with us', 'About us', 'FAQ']},
              { title: "Support", class: "", arr: ['Account', 'Support center', 'Feedback', 'Contacts']},
              { title: "Stay Connected", class: "footer__newsletter", area: 
                <>
                  <p>Questions of feedback? we&apos;d <br /> love to hear from you</p>
                  <form action="" className="footer__form">
                    <input type="email" placeholder="Email address" className="footer__input"/>
                    <button type="submit" className="footer__button">
                      <i className="ri-arrow-right-s-line"></i>
                    </button>
                  </form>
                </>
              }
            ].map((item, i) => (
              <div className={item.class} key={i}>
                <h3 className="footer__title">{item.title}</h3>
                <ul className="footer__links">
                  {item.arr ?
                    item.arr.map((item, i) => <li key={i}><a href="#" className="footer__link">{item}</a></li>) : item.area
                  }
                </ul>
              </div>
            ))}
          </div>
        </div>
        <span className="footer__copy">
          &#169; All Rights Reserved By Bedicode
        </span>
      </footer>
      <a href="#" className={`scrollup ${scrollUp ? "show-scroll" : ""}`} id="scroll-up">
        <i className="ri-arrow-up-line"></i>
      </a>
    </>
  );
}
