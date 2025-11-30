class NewsContent extends HTMLElement {
	constructor() {
		super();
}

	connectedCallback() {
		this.innerHTML =
        `
        <div class="owl-container">
            <div class="owl-carousel owl-service-item news-owl-carousel">
                <div class="transparent-item">
                    <div class="service-item">
                    <div class="transparent-icon">
                        <img src="images/news/TUP Cavite students awarded by BFP.jpg" alt="news-image">
                    </div>
                        <div class="transparent-header">
                            <h4>TUP Cavite students awarded by BFP</h4>
                            <hr>
                            <p>In line with the celebration of Buwan ng Panitikan 2022 "Muling Pagtuklas sa Karunungang-Bayan, BFP Dasmarinas", "SA PAG-IWAS SA ...</p>
                            <a href="">Learn More</a>
                        </div>
                    </div>
                </div>

                <div class="transparent-item">
                    <div class="service-item">
                        <div class="transparent-icon">
                            <img src="images/news/On the ISO Award of TUP in Cavite.jpg" alt="news-image">
                        </div>
                        <div class="transparent-header">
                            <h4>On the ISO Award of TUP in Cavite</h4>
                            <hr>
                            <p>I am well pleased to have had the honor to speak before the employees and faculty members of ...</p>
                            <br>
                            <a href="">Learn More</a>
                        </div>
                    </div>
                </div>

                <div class="transparent-item">
                    <div class="service-item">
                        <div class="transparent-icon">
                            <img src="images/news/TUP Cavite Students show their inventions.jpg" alt="news-image">
                        </div>
                        <div class="transparent-header">
                            <h4>TUP - Cavite Students show their inventions</h4>
                            <hr>
                            <p>On Tuesday, April 2, 2019, we visited TUP Cavite to explain to the academic officials in the campus ...</p>
                            <br>
                            <a href="">Learn More</a>
                        </div>
                    </div>
                </div>

                <div class="transparent-item">
                    <div class="service-item">
                        <div class="transparent-icon">
                            <img src="images/news/TUPC congratulates new LPTs.jpg" alt="news-image">
                        </div>
                        <div class="transparent-header">
                            <h4>TUPC congratulates new LPTs</h4>
                            <hr>
                            <p>Congratulations to the January 2022 LET Exam Passers. We have 85.71% passing rate.</p>
                            <br>
                            <a href="">Learn More</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        `        
    }
  }
  
  customElements.define('news-content-component', NewsContent);
  