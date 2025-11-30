class Header extends HTMLElement {
	constructor() {
		super();
}

	connectedCallback() {
		this.innerHTML = 
			`
			<header class="">
				<div class="d-none d-lg-flex header-link-container">
					<div class="header-link-list-container">
						<ul>
							<li>www.tupcavite.edu.ph</li>
							<li><a class="header-link" href="https://nas.tupcavite.edu.ph:5001" 
							target="_blank" rel="noreferrer noopener">TUPC NAS</a></li>
							<li><a class="header-link" href="careers.html">Careers</a></li>
							<li>ERS Portal: <a class="header-link" href="https://ers.tup.edu.ph/aims/students/" 
							target="_blank" rel="noreferrer noopener">Student</a></li>
							<li><a class="header-link" href="https://ers.tup.edu.ph/aims/faculty/" 
							target="_blank" rel="noreferrer noopener">Faculty</a></li>
							<li><a class="header-link" href="">Feedback</a></li>
						</ul>
					</div>
				</div>
			</header>
			
			`
		;
	}
}

customElements.define('header-component', Header);
