class Footer extends HTMLElement{
  constructor(){
    super();
  }

  connectedCallback() {
    this.innerHTML = 
    `
    <footer>
      <div class="footer-dark">
        <div class="container">
          <div class="row">
            <div class="col-sm-6 col-md-3 item text">
              <h3> Most Popular Links</h3>
              <ul>
                <li><i class="fa-solid fa-angle-right"></i><a href="admission.html"> Enroll Now</a></li>
                <li><i class="fa-solid fa-angle-right"></i><a href="https://ers.tup.edu.ph/aims/students/" 
                target="_blank" rel="noreferrer noopener"> Student Portal</a></li>
                <li><i class="fa-solid fa-angle-right"></i><a href="programs.html"> Program and Courses</a></li>
                <li><i class="fa-solid fa-angle-right"></i><a href="https://www.google.com/maps/place/Technological+University+of+the+Philippines+%E2%80%93+Cavite/@14.3450591,120.9639132,17z/data=!3m1!4b1!4m5!3m4!1s0x3397d43fdf3bf3d3:0x756d61b3739581bc!8m2!3d14.3450539!4d120.9661019" 
                target="_blank" rel="noreferrer noopener"> Visiting the University</a></li>
                <li><i class="fa-solid fa-angle-right"></i><a href="student-handbook.html"> TUP Student Handbook</a></li>
                <li><i class="fa-solid fa-angle-right"></i><a href="support-osa.html"> Office of Student Affairs</a></li>
                <li><i class="fa-solid fa-angle-right"></i><a href="https://www.facebook.com/TUPCAA/"
                target="_blank" rel="noreferrer noopener"> Alumni Office</a></li>
              </ul>
              
            </div>
            <div class="col-sm-6 col-md-3 item text">
              <h3>How to Find Us</h3>
              <a a href="https://www.google.com/maps/place/Technological+University+of+the+Philippines+%E2%80%93+Cavite/@14.3450591,120.9639132,17z/data=!3m1!4b1!4m5!3m4!1s0x3397d43fdf3bf3d3:0x756d61b3739581bc!8m2!3d14.3450539!4d120.9661019" 
              target="_blank" rel="noreferrer noopener">
              <ul>
              <li>
              Carlos Q. Trinidad Avenue <br>
              Brgy. Salawag<br>
              Dasmariñas City, Cavite<br>
              4114<br>
              <li>
              <ul>
              </a>
            </div>

            <div class="col-sm-12 col-md-6 item text">
              <h3>About Philippine Government</h3>
              <p>
                Learn more about the Philippine government, its structure, how government works and the people behind it.
              </p>
              <ul>
                <li><i class="fa-solid fa-angle-right"></i><a href="https://www.gov.ph"
                target="_blank" rel="noreferrer noopener"> Official Gazette</a></li>
                <li><i class="fa-solid fa-angle-right"></i><a href="https://data.gov.ph"
                target="_blank" rel="noreferrer noopener"> Open Data Portal</a></li>
              </ul>
              
              <br>
              <h3>Government Links</h3>
              <ul>
                <li><i class="fa-solid fa-angle-right"></i><a href="https://president.gov.ph"
                target="_blank" rel="noreferrer noopener"> Office of the President</a></li>
                <li><i class="fa-solid fa-angle-right"></i><a href="https://ovp.gov.ph"
                target="_blank" rel="noreferrer noopener"> Office of the Vice President</a></li>
                <li><i class="fa-solid fa-angle-right"></i><a href="http://legacy.senate.gov.ph"
                target="_blank" rel="noreferrer noopener"> Senate of the Philippines</a></li>
                <li><i class="fa-solid fa-angle-right"></i><a href="https://www.congress.gov.ph"
                target="_blank" rel="noreferrer noopener"> House of Representatives</a></li>
                <li><i class="fa-solid fa-angle-right"></i><a href="https://sc.judiciary.gov.ph"
                target="_blank" rel="noreferrer noopener"> Supreme Court</a></li>
                <li><i class="fa-solid fa-angle-right"></i><a href="http://ca.judiciary.gov.ph"
                target="_blank" rel="noreferrer noopener"> Court of Appeals</a></li>
                <li><i class="fa-solid fa-angle-right"></i><a href="https://sb.judiciary.gov.ph"
                target="_blank" rel="noreferrer noopener"> Sandiganbayan</a></li>
              </ul>
            </div>
            <div class="col item social">
              <a href="#"><i class="fab fa-facebook"></i></a>
              <a href="#"><i class="fab fa-twitter"></i></a>
              <a href="#"><i class="fab fa-instagram"></i></a>
              <a href="#"><i class="fab fa-snapchat"></i></a>
            </div>
          </div>
          <p class="copyright">Copyright © All Rights Reserved 2022 - tupcavite.edu.ph</p>
        </div>
      </div>
    </footer>
    `
  }
}

customElements.define('footer-component', Footer);
