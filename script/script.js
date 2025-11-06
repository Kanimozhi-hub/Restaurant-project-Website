//Nested popup:
 // Show main popup
 function openMainPopup() {
  document.getElementById("mainPopup").style.display = "block";
}

// Hide main popup
function closeMainPopup() {
  document.getElementById("mainPopup").style.display = "none";
}

// Show nested popup
function openNestedPopup() {
  document.getElementById("nestedPopup").style.display = "block";
}

// Hide nested popup
function closeNestedPopup() {
  document.getElementById("nestedPopup").style.display = "none";
}

// Close popups if clicked outside
window.onclick = function(event) {
  let main = document.getElementById("mainPopup");
  let nested = document.getElementById("nestedPopup");
  if (event.target == main) main.style.display = "none";
  if (event.target == nested) nested.style.display = "none";
}


//autofill mail and password when click input field:
function fillEmail() {
  document.getElementById("email").value = "amjaann@gmail.com";
}

function fillPassword() {
  document.getElementById("password").value = "mypassword123";
}



//autoslide:
const track = document.getElementById('track');
  const cards = document.querySelectorAll('.card');
  const container = document.querySelector('.scroll-area');
  const totalWidth = [...cards].reduce((sum, c) => sum + c.offsetWidth + 10, 0); // all cards + gaps
  const visibleWidth = container.offsetWidth;

  let position = 0;
  let direction = -1; // -1 = move right to left, 1 = move left to right
  const speed = 3.5; // pixels per frame

  function animate() {
    position += direction * speed;

    // Reverse direction at edges
    if (position <= -(totalWidth - visibleWidth)) {
      direction = 1; // move right
    } else if (position >= 0) {
      direction = -1; // move left
    }

    track.style.transform = `translateX(${position}px)`;
    requestAnimationFrame(animate);
  }

  animate();




