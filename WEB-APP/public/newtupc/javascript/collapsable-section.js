var coll = document.getElementsByClassName("collapsable-section");
var i;

for (i = 0; i < coll.length; i++) {
    coll[i].addEventListener("click", function() {
    this.classList.toggle("collapsable-section-active");
    var content = this.nextElementSibling;
    if (content.style.maxHeight){
        content.style.maxHeight = null;
    } else {
        content.style.maxHeight = content.scrollHeight + "px";
    }
    $(this).find('i').toggleClass('fa-arrow-down-wide-short fa-arrow-up-wide-short')
    });
}