class NewsContent extends HTMLElement {
	constructor() {
		super();
}

	connectedCallback() {
		this.innerHTML =
        `
        <div class="president-news-item">
            <div class="service-item">
            <div class="president-news-icon">
                <img src="images/news-filler.jpg" alt="service-icon-01">
            </div>
            <div class="president-news-header">
                <h4>News Title 1</h4>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam quis quam quis diam gravida posuere et at urna.</p>
                <a href="">Learn More</a>
            </div>
            </div>
        </div>

        <div class="president-news-item">
            <div class="service-item">
            <div class="president-news-icon">
                <img src="images/news-filler.jpg" alt="service-icon-01">
            </div>
            <div class="president-news-header">
                <h4>News Title 2</h4>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam quis quam quis diam gravida posuere et at urna.</p>
                <a href="">Learn More</a>
            </div>
            </div>
        </div>

        <div class="president-news-item">
            <div class="service-item">
            <div class="president-news-icon">
                <img src="images/news-filler.jpg" alt="service-icon-01">
            </div>
            <div class="president-news-header">
                <h4>News Title 3</h4>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam quis quam quis diam gravida posuere et at urna.</p>
                <a href="">Learn More</a>
            </div>
            </div>
        </div>

        <div class="president-news-item">
            <div class="service-item">
            <div class="president-news-icon">
                <img src="images/news-filler.jpg" alt="service-icon-01">
            </div>
            <div class="president-news-header">
                <h4>News Title 4</h4>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam quis quam quis diam gravida posuere et at urna.</p>
                <a href="">Learn More</a>
            </div>
            </div>
        </div>
        `        
    }
  }
  
  customElements.define('president-news-content-component', Footer);
  