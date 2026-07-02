// 1. COOKIE NOTIFICATION - localStorage გამოყენება
var cookieBar = document.getElementById('cookie');
var cookieBtn = document.getElementById('cookieBtn');

// შევამოწმოთ localStorage-ში cookie მიღებულია თუ არა
if (!localStorage.getItem('cookieAccepted')) {
  setTimeout(function() {
    cookieBar.classList.add('show');
  }, 1000);
}

cookieBtn.addEventListener('click', function() {
  localStorage.setItem('cookieAccepted', 'true');
  cookieBar.classList.remove('show');
});


// 2. HEADER - scroll-ზე ფონი იცვლება
var header = document.getElementById('header');

window.addEventListener('scroll', function() {
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});


// 3. BURGER MENU
var burger = document.getElementById('burger');
var nav = document.getElementById('nav');

burger.addEventListener('click', function() {
  burger.classList.toggle('open');
  nav.classList.toggle('open');
});

// nav link-ზე დაჭერისას მენიუ დაიხურება
var navLinks = nav.querySelectorAll('a');
navLinks.forEach(function(link) {
  link.addEventListener('click', function() {
    burger.classList.remove('open');
    nav.classList.remove('open');
  });
});


// 4. FETCH - API-დან ინფორმაციის მოტანა (async/await)
async function loadRecipes() {
  var grid = document.getElementById('recipesGrid');

  try {
    var response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=3');
    var data = await response.json();

    var html = '';
    data.forEach(function(item) {
      // სახელი მოვჭრათ
      var title = item.title.length > 35 ? item.title.slice(0, 35) + '...' : item.title;
      var body = item.body.length > 80 ? item.body.slice(0, 80) + '...' : item.body;

      html += '<div class="recipe-card">';
      html += '<h4>' + title + '</h4>';
      html += '<p>' + body + '</p>';
      html += '</div>';
    });

    grid.innerHTML = html;

  } catch (error) {
    grid.innerHTML = '<p style="color:#888">ინფორმაცია ვერ ჩაიტვირთა.</p>';
  }
}

loadRecipes();


// 5. SCROLL TO TOP ღილაკი
var scrollBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', function() {
  if (window.scrollY > 400) {
    scrollBtn.classList.add('show');
  } else {
    scrollBtn.classList.remove('show');
  }
});

scrollBtn.addEventListener('click', function() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
