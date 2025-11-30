class NavBar extends HTMLElement {
	constructor() {
		super();
}

	connectedCallback() {
		this.innerHTML =
			`
			<nav class="navbar navbar-expand-lg sticky-top">

				<!-- Toggler/collapsibe Button -->
				<button class="navbar-toggler" type="button" data-toggle="collapse" data-target="#collapsableNavbar">
					<span class="navbar-toggler-icon"><i class="fa fa-bars"></i></span>
				</button>
				<div class="shrink-div">
					<a href="index.html"><img class="shrink-gear-gif" src="images/gear-spin.gif"></a>
					<p>TUP - Cavite</p>
				</div>
				<!-- Links -->
				<div class="collapse navbar-collapse" id="collapsableNavbar">
					<ul class="navbar-nav">
						<a href="index.html"><img class="gear-gif" src="images/gear-spin.gif"></a>
						<li class="nav-item">
							<div class="custom-dropdown">
								<div class=""></div>
								<a class="custom-dropdown-head">About <i class="fa fa-caret-down"></i></a>
								<div class="custom-dropdown-wrapper">
									<div class="custom-dropdown-menu">
										<ul>
											<li><a class="custom-dropdown-link" href="tupc-regents.html">Board of Regents</a></li>
											<li><a class="custom-dropdown-link" href="tupc-officials.html">Campus Officials</a></li>
											<li><a class="custom-dropdown-link" href="tupc-mandate.html">TUP Mandate</a></li>
											<li><a class="custom-dropdown-link" href="tupc-mission-vision.html">Vision, Mission, Core Values, Strategic Goals</a></li>
											<li><a class="custom-dropdown-link" href="tupc-seal-history.html">TUP Seal and History</a></li>
											<li><a class="custom-dropdown-link" href="tupc-hymn.html">TUP Hymn</a></li>
											<li><a class="custom-dropdown-link" href="tupc-transparency-seal.html">Transparency Seal</a></li>
										</ul>
									</div>
								</div>
							</div>
						</li>

						<li class="nav-item">
							<div class="custom-dropdown">
								<a class="custom-dropdown-head">Academics <i class="fa fa-caret-down"></i></a>
								<div class="custom-dropdown-wrapper">
									<div class="custom-dropdown-menu">
										<ul>
											<li><a class="custom-dropdown-link" href="programs.html">Programs</a></li>
											<li><a class="custom-dropdown-link" href="academics-tuition.html">Estimated Tuition Fees</a></li>
											<li><a class="custom-dropdown-link" href="acad-calendar.html">Academic Calendar</a></li>
										</ul>
									</div>
								</div>
							</div>
						</li>

						<li class="nav-item">
							<div class="custom-dropdown">
								<a class="custom-dropdown-head">Students <i class="fa fa-caret-down"></i></a>
								<div class="custom-dropdown-wrapper">
									<div class="custom-dropdown-menu">
										<ul>
											<li><a class="custom-dropdown-link" href="https://ers.tup.edu.ph/aims/applicants/"
											target="_blank" rel="noreferrer noopener">Application</a></li>
											<li><a class="custom-dropdown-link" href="admission.html">Admission Procedure</a></li>
											<li><a class="custom-dropdown-link" href="student-fees.html">Assessment of Fees</a></li>
											<li><a class="custom-dropdown-link" href="https://www.facebook.com/tupc.osa" target="_blank">The Office of Student Affairs</a></li>
											<li><a class="custom-dropdown-link" href="student-handbook.html">Student Handbook</a></li>
											<li><a class="custom-dropdown-link" href="student-scholarship.html">Apply for Scholarship</a></li>
											<li><a class="custom-dropdown-link" href="student-org.html">Student Organizations</a></li>
										</ul>
									</div>
								</div>
							</div>
						</li>

						<li class="nav-item">
							<div class="custom-dropdown">
								<a class="custom-dropdown-head">Departments <i class="fa fa-caret-down"></i></a>
								<div class="custom-dropdown-wrapper">
									<div class="custom-dropdown-menu">
										<ul>
											<li><a class="custom-dropdown-link" href="department-dit.html">Department of Industrial Technology</a></li>
											<li><a class="custom-dropdown-link" href="department-die.html">Department of Industrial Education</a></li>
											<li><a class="custom-dropdown-link" href="department-de.html">Department of Engineering Sciences</a></li>
											<li><a class="custom-dropdown-link" href="department-la.html">Department of Liberal Arts</a></li>
											<li><a class="custom-dropdown-link" href="department-msd.html">Department of Mathematics and Sciences </a></li>
											<li><a class="custom-dropdown-link" href="department-pe.html">Department of Physical Education, Culture and Sports</a></li>
										</ul>
									</div>
								</div>
							</div>
						</li>

						<li class="nav-item">
							<div class="custom-dropdown">
								<a class="custom-dropdown-head">Support Offices <i class="fa fa-caret-down"></i></a>
								<div class="custom-dropdown-wrapper">
									<div class="custom-dropdown-menu">
										<ul>
											<li><a class="custom-dropdown-link" href="support-our.html">Office of the Campus Registrar</a></li>
											<li><a class="custom-dropdown-link" href="support-osa.html">Office of Student Affairs</a></li>
											<li><a class="custom-dropdown-link" href="support-umdc.html">Office of Health Services</a></li>
											<li><a class="custom-dropdown-link" href="support-irjp.html">Office of Industrial Relation and Job Placement</a></li>
											<li><a class="custom-dropdown-link" href="support-uitc.html">Office of University Information Technology</a></li>
											<li><a class="custom-dropdown-link" href="support-ul.html">Office of Campus Librarian</a></li>
											<li><a class="custom-dropdown-link" href="support-idc.html">Infrastracture Development Office</a></li>
											<li><a class="custom-dropdown-link" href="support-gad.html">Office of Gender and Development</a></li>
											<li><a class="custom-dropdown-link" href="support-guidance.html">Office of Guidance Services</a></li>
										</ul>
									</div>
								</div>
							</div>
						</li>

						<li class="nav-item">
							<a class="custom-dropdown-head" href="research-and-extension.html">Research and Extension</a>
						</li>

						<li class="nav-item">
							<a class="custom-dropdown-head" href="procurement.html">Procurement</a>
						</li>

						<li class="nav-item">
							<a class="custom-dropdown-head" href="president-corner.html">President's Corner</a>
						</li>

						<!-- BUTTONS -->
						<div class="nav-button-parent" id="nav-button-parent">

							<li class="nav-item">
								<button class="custom-dropdown-button collapsed" data-toggle="collapse" data-target="#about"
									aria-expanded="false" aria-controls="about">
									About <i class="fa fa-caret-down"></i>
								</button>
								<div class="collapse custom-dropdown-menu2" id="about" data-parent="#nav-button-parent">
									<ul>
										<li><a class="custom-dropdown-link2" href="tupc-regents.html">Board of Regents</a></li>
										<li><a class="custom-dropdown-link2" href="tupc-officials.html">Campus Officials</a></li>
										<li><a class="custom-dropdown-link2" href="tupc-mandate.html">TUP Mandate</a></li>
										<li><a class="custom-dropdown-link2" href="tupc-mission-vision.html">Vision, Mission, Core Values, Strategic Goals</a></li>
										<li><a class="custom-dropdown-link2" href="tupc-seal-history.html">TUP Seal and History</a></li>
										<li><a class="custom-dropdown-link2" href="tupc-hymn.html">TUP Hymn</a></li>
										<li><a class="custom-dropdown-link2" href="tupc-transparency-seal.html">Transparency Seal</a></li>
									</ul>
								</div>
							</li>

							<li class="nav-item">
								<button class="custom-dropdown-button collapsed" data-toggle="collapse" data-target="#academics"
									aria-expanded="false" aria-controls="academics">
									Academics <i class="fa fa-caret-down"></i>
								</button>
								<div class="collapse custom-dropdown-menu2" id="academics" data-parent="#nav-button-parent">
									<ul>
										<li><a class="custom-dropdown-link2" href="programs.html">Programs</a></li>
										<li><a class="custom-dropdown-link2" href="academics-tuition.html">Estimated Tuition Fees</a></li>
										<li><a class="custom-dropdown-link2" href="acad-calendar.html">Academic Calendar</a></li>
									</ul>
								</div>
							</li>


							<li class="nav-item">
								<button class="custom-dropdown-button collapsed" data-toggle="collapse" data-target="#students"
									aria-expanded="false" aria-controls="students">
									Students <i class="fa fa-caret-down"></i>
								</button>
								<div class="collapse custom-dropdown-menu2" id="students" data-parent="#nav-button-parent">
									<ul>
										<li><a class="custom-dropdown-link2" href="https://ers.tup.edu.ph/aims/applicants/"
										target="_blank" rel="noreferrer noopener">Application</a></li>
										<li><a class="custom-dropdown-link2" href="admission.html">Admission Procedure</a></li>
										<li><a class="custom-dropdown-link2" href="student-fees.html">Assessment of Fees</a></li>
										<li><a class="custom-dropdown-link2" href="support-osa.html">The Office of Student Affairs</a></li>
										<li><a class="custom-dropdown-link2" href="student-handbook.html">Student Handbook</a></li>
										<li><a class="custom-dropdown-link2" href="student-scholarship.html">Apply for Scholarship</a></li>
									</ul>
								</div>
							</li>

							<li class="nav-item">
								<button class="custom-dropdown-button collapsed" data-toggle="collapse" data-target="#departments"
									aria-expanded="false" aria-controls="departments">
									Departments <i class="fa fa-caret-down"></i>
								</button>
								<div class="collapse custom-dropdown-menu2" id="departments" data-parent="#nav-button-parent">
									<ul>
										<li><a class="custom-dropdown-link2" href="department-dit.html">Department of Industrial Technology</a></li>
										<li><a class="custom-dropdown-link2" href="department-die.html">Department of Industrial Education</a></li>
										<li><a class="custom-dropdown-link2" href="department-de.html">Department of Engineering Sciences</a></li>
										<li><a class="custom-dropdown-link2" href="department-la.html">Liberal Arts Department</a></li>
										<li><a class="custom-dropdown-link2" href="department-msd.html">Math And Science Department</a></li>
										<li><a class="custom-dropdown-link2" href="department-pe.html">Physical Education Department</a></li>
									</ul>
								</div>
							</li>

							<li class="nav-item">
								<button class="custom-dropdown-button collapsed" data-toggle="collapse" data-target="#support-office"
									aria-expanded="false" aria-controls="support-office">
									Support Offices <i class="fa fa-caret-down"></i>
								</button>
								<div class="collapse custom-dropdown-menu2" id="support-office" data-parent="#nav-button-parent">
									<ul>
										<li><a class="custom-dropdown-link2" href="support-our.html">Office of the Campus Registrar</a></li>
										<li><a class="custom-dropdown-link2" href="support-osa.html">Office of Student Affairs</a></li>
										<li><a class="custom-dropdown-link2" href="support-umdc.html">Office of Health Services</a></li>
										<li><a class="custom-dropdown-link2" href="support-irjp.html">Office of Industrial Relation and Job Placement</a></li>
										<li><a class="custom-dropdown-link2" href="support-uitc.html">Office University Information Technology</a></li>
										<li><a class="custom-dropdown-link2" href="support-ul.html">Office of Campus Librarian</a></li>
										<li><a class="custom-dropdown-link2" href="support-idc.html">Infrastracture Development Office</a></li>
										<li><a class="custom-dropdown-link2" href="support-gad.html">Office of Gender and Development</a></li>
										<li><a class="custom-dropdown-link2" href="support-guidance.html">Office of Guidance Services</a></li>
									</ul>
								</div>
							</li>

							<li class="nav-item button-nav">
								<a class="custom-dropdown-button" href="research-and-extension.html">Research and Extension</a>
							</li>

							<li class="nav-item button-nav">
								<a class="custom-dropdown-button" href="procurement.html">Procurement</a>
							</li>

							<li class="nav-item button-nav">
								<a class="custom-dropdown-button" href="president-corner.html">President's Corner</a>
							</li>

						</div>
					</ul>
				</div>
			</nav>
			
			`
		;
	}
}

customElements.define('navbar-component', NavBar);
