import { useEffect, useRef, useState } from "react";
import "./../pages/Home.css";

const Home = () => {
  /*
   * =========================================================
   * SLIDER
   *
   * DOM structure:
   *
   * 0 = clone of slide 4
   * 1 = slide 1
   * 2 = slide 2
   * 3 = slide 3
   * 4 = slide 4
   * 5 = clone of slide 1
   *
   * We start at slide 1 => index 1
   * =========================================================
   */

  const [currentSlide, setCurrentSlide] = useState(1);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const sliderRef = useRef(null);
  const autoSlideRef = useRef(null);
  const isHoveringRef = useRef(false);

  const TOTAL_SLIDES = 4;

  /*
   * =========================================================
   * MOVE TO SLIDE
   * =========================================================
   */

  const moveToSlide = (index) => {
    if (isTransitioning) return;

    setIsTransitioning(true);
    setCurrentSlide(index);
  };

  /*
   * =========================================================
   * NEXT
   * =========================================================
   */

  const nextSlide = () => {
    if (isTransitioning) return;

    moveToSlide(currentSlide + 1);
  };

  /*
   * =========================================================
   * PREVIOUS
   * =========================================================
   */

  const previousSlide = () => {
    if (isTransitioning) return;

    moveToSlide(currentSlide - 1);
  };

  /*
   * =========================================================
   * TRANSITION END
   *
   * When we reach:
   *
   * clone slide 1 => instantly reset to real slide 1
   *
   * clone slide 4 => instantly reset to real slide 4
   * =========================================================
   */

  const handleTransitionEnd = () => {
    setIsTransitioning(false);

    /*
     * SLIDE 4 -> CLONE SLIDE 1
     *
     * index 5
     *
     * Reset to real slide 1 => index 1
     */

    if (currentSlide === TOTAL_SLIDES + 1) {
      if (!sliderRef.current) return;

      sliderRef.current.style.transition = "none";

      setCurrentSlide(1);

      requestAnimationFrame(() => {
        if (!sliderRef.current) return;

        sliderRef.current.style.transition = "";
      });
    }

    /*
     * SLIDE 1 -> CLONE SLIDE 4
     *
     * index 0
     *
     * Reset to real slide 4 => index 4
     */

    if (currentSlide === 0) {
      if (!sliderRef.current) return;

      sliderRef.current.style.transition = "none";

      setCurrentSlide(TOTAL_SLIDES);

      requestAnimationFrame(() => {
        if (!sliderRef.current) return;

        sliderRef.current.style.transition = "";
      });
    }
  };

  /*
   * =========================================================
   * REAL SLIDE NUMBER
   * Used by indicators
   * =========================================================
   */

  const getRealSlide = () => {
    if (currentSlide === 0) {
      return 4;
    }

    if (currentSlide === 5) {
      return 1;
    }

    return currentSlide;
  };

  /*
   * =========================================================
   * GO TO SLIDE
   * =========================================================
   */

  const goToSlide = (slideNumber) => {
    if (isTransitioning) return;

    moveToSlide(slideNumber);
  };

  /*
   * =========================================================
   * AUTO SLIDER
   * =========================================================
   */

  useEffect(() => {
    // clearInterval(autoSlideRef.current);
    // autoSlideRef.current = setInterval(() => {
    //   if (!isHoveringRef.current && !isTransitioning) {
    //     setCurrentSlide((prev) => prev + 1);
    //     setIsTransitioning(true);
    //   }
    // }, 6000);
    // return () => {
    //   clearInterval(autoSlideRef.current);
    // };
  }, [currentSlide, isTransitioning]);

  /*
   * =========================================================
   * MOUSE ENTER
   *
   * Stop automatic movement while user is interacting
   * with the slider.
   * =========================================================
   */

  const handleMouseEnter = () => {
    isHoveringRef.current = true;

    clearInterval(autoSlideRef.current);
  };

  /*
   * =========================================================
   * MOUSE LEAVE
   * =========================================================
   */

  const handleMouseLeave = () => {
    isHoveringRef.current = false;

    clearInterval(autoSlideRef.current);

    // autoSlideRef.current = setInterval(() => {
    //   if (!isHoveringRef.current && !isTransitioning) {
    //     setCurrentSlide((prev) => prev + 1);
    //     setIsTransitioning(true);
    //   }
    // }, 6000);
  };

  return (
    <section className="home-section">
      <div
        className="home-img"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {/* =====================================================
            SLIDER
        ====================================================== */}

        <div
          ref={sliderRef}
          className={`home-slides ${
            isTransitioning ? "slider-transition" : "slider-no-transition"
          }`}
          style={{
            transform: `translateX(-${currentSlide * 16.6666667}%)`,
          }}
          onTransitionEnd={handleTransitionEnd}
        >
          {/* ==================================================
              CLONE OF SLIDE 4
              ================================================== */}

          <div className="home-slide slide-4-clone">
            <div className="card-img-overlay">
              <div className="c-container">
                <div className="home-content">
                  <div className="b-title">
                    <img
                      src="/images/slide4-title.png"
                      alt="Slide 4"
                      className="guns"
                    />
                  </div>

                  <p className="card-text">Slide four description goes here.</p>

                  <a href="/store" className="view-store-btn">
                    <span />
                    <span />
                    <span />
                    <span />
                    View Store
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* ==================================================
              SLIDE 1
              ================================================== */}

          <div className="home-slide slide-1">
            <div className="card-img-overlay">
              <div className="c-container">
                <div className="home-content">
                  <div className="b-title">
                    <img src="./assets/guns1.png" alt="guns" className="guns" />
                  </div>

                  <p className="card-text">
                    The Best Selection of Guns. We are Manufacturer, whole
                    seller, and retailer of AR-15 guns, guns parts and
                    accessories.
                  </p>

                  <a href="/store" className="view-store-btn">
                    <span />
                    <span />
                    <span />
                    <span />
                    View Store
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* ==================================================
              SLIDE 2
              ================================================== */}

          <div className="home-slide slide-2">
            <div className="card-img-overlay">
              <div className="c-container">
                <div className="home-content">
                  {/* Slide 2 can have completely different HTML */}
                  <h2 className="slide2-title-1">
                    WELCOME TO <i class="bi bi-crosshair "></i>
                  </h2>
                  <h1 className="slide2-title">TRIGGER INOVATIONS</h1>

                  <p className="card-text">
                    Don't miss this months killer deals on AR-15 Guns and
                    Accessories. Special 10% discount to our regular customers
                    is a given.
                  </p>

                  <div className="slide2-extra">
                    <span>NEW COLLECTION</span>
                  </div>

                  <a href="/store" className="view-store-btn">
                    <span />
                    <span />
                    <span />
                    <span />
                    CHECK OUT DEALS
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* ==================================================
              SLIDE 3
              ================================================== */}

          <div className="home-slide slide-3">
            <div className="card-img-overlay">
              <div className="c-container">
                <div className="home-content">
                  {/* Completely different structure */}

                  <div className="slide3-content">
                    <h1>SAVE UPTO $200</h1>
                    <h2 className="slide2-title-1">ON YOUR NEW FIREAMR GUNS</h2>

                    <p className="card-text">
                      Don't miss the opportunity to upgrade you collection with
                      our newest selection.
                    </p>
                  </div>

                  <a href="/store" className="view-store-btn">
                    <span />
                    <span />
                    <span />
                    <span />
                    Discover
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* ==================================================
              SLIDE 4
              ================================================== */}

          <div className="home-slide slide-4">
            <div className="card-img-overlay">
              <div className="c-container">
                <div className="home-content">
                  <h1 className="slide2-title">HOT OFFERS ON GUN</h1>
                  <h1 className="slide2-title">& ACCESSORIES </h1>
                  <a href="/store" className="view-store-btn">
                    <span />
                    <span />
                    <span />
                    <span />
                    SHOP NOW
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* ==================================================
              CLONE OF SLIDE 1
              ================================================== */}

          <div className="home-slide slide-1-clone">
            <div className="card-img-overlay">
              <div className="c-container">
                <div className="home-content">
                  <div className="b-title">
                    <img
                      src="/images/slide1-title.png"
                      alt="Slide 1"
                      className="guns"
                    />
                  </div>

                  <p className="card-text">
                    This is the content of slide one. You can completely change
                    this HTML.
                  </p>

                  <a href="/store" className="view-store-btn">
                    <span />
                    <span />
                    <span />
                    <span />
                    View Store
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* =====================================================
            LEFT ARROW
        ====================================================== */}

        <button
          type="button"
          className="slider-arrow slider-arrow-left"
          onClick={previousSlide}
          disabled={isTransitioning}
          aria-label="Previous slide"
        >
          <span>‹</span>
        </button>

        {/* =====================================================
            RIGHT ARROW
        ====================================================== */}

        <button
          type="button"
          className="slider-arrow slider-arrow-right"
          onClick={nextSlide}
          disabled={isTransitioning}
          aria-label="Next slide"
        >
          <span>›</span>
        </button>

        {/* =====================================================
            INDICATORS
        ====================================================== */}

        <div className="slider-indicators">
          <button
            type="button"
            className={`slider-dot ${getRealSlide() === 1 ? "active" : ""}`}
            onClick={() => goToSlide(1)}
            disabled={isTransitioning}
            aria-label="Slide 1"
          />
          <button
            type="button"
            className={`slider-dot ${getRealSlide() === 2 ? "active" : ""}`}
            onClick={() => goToSlide(2)}
            disabled={isTransitioning}
            aria-label="Slide 2"
          />

          <button
            type="button"
            className={`slider-dot ${getRealSlide() === 3 ? "active" : ""}`}
            onClick={() => goToSlide(3)}
            disabled={isTransitioning}
            aria-label="Slide 3"
          />

          <button
            type="button"
            className={`slider-dot ${getRealSlide() === 4 ? "active" : ""}`}
            onClick={() => goToSlide(4)}
            disabled={isTransitioning}
            aria-label="Slide 4"
          />
        </div>
      </div>
    </section>
  );
};

export default Home;
