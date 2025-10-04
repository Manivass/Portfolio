window.onload = () => {
  // SideMenu logic
  const SideMenu = document.querySelector('#Sidemenu');

  window.openMenu = function () {
    SideMenu.style.transform = 'translateX(-16rem)';
  };

  window.closeMenu = function () {
    SideMenu.style.transform = 'translateX(16rem)';
  };

  // Navbar scroll logic
  const navBar = document.querySelector('#navbar');
  const navLink = document.querySelector('#navbar ul');

  console.log("Scroll setup ready");

  window.addEventListener('scroll', () => {
    console.log("Scrolly:", window.scrollY);
  if (window.scrollY > 20) {
      navBar.classList.add('bg-gray-200', 'bg-opacity-50', 'background-blur-lg', 'shadow-sm');
      navLink.classList.remove('bg-white', 'bg-opacity-50', 'shadow-sm');
    } else {
      navBar.classList.remove('bg-gray-200', 'bg-opacity-50', 'background-blur-lg', 'shadow-sm');
      navLink.classList.add('bg-white', 'bg-opacity-50', 'shadow-sm');
    }
    
  });
 const Moon = document.querySelector(".Moon");
 const Main = document.querySelector(".main");
 const SieMenu = document.querySelector("#SideMenu");

  Moon.addEventListener("click",()=>{
 Main.classList.toggle("bg-red-500");
  // Main.classList.toggle("bg-blue-500");
  
  SieMenu.classList.toggle("bg-gray-100");
  SieMenu.classList.toggle("bg-red-700");
 });
 
};
