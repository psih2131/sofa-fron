<template>
  <footer class="footer">
    <div class="container footer__inner">
      <img class="footer__logo" src="~/assets/images/footer-logo.png" alt="Виктория" width="185" height="223">

      <div class="footer__col">
        <p class="footer__title">Меню</p>
        <nav class="footer__links">
          <NuxtLink to="/">Главная</NuxtLink>
          <NuxtLink to="/about">О нас</NuxtLink>
          <NuxtLink to="/categories">Каталог</NuxtLink>
          <NuxtLink to="/where">Где купить</NuxtLink>
        </nav>
      </div>

      <div class="footer__col footer__col--info">
        <p class="footer__title">Информация</p>
        <div class="footer__links">
          <NuxtLink to="/documents/personal">Согласие на обработку персональных данных</NuxtLink>
          <p>Размещенная на сайте информация носит информационный характер и не является официальной офертой.</p>
        </div>
      </div>

      <div class="footer__col footer__col--contacts">
        <p class="footer__title">Контакты</p>
        <p class="footer__contacts">
          Тел./Факс <a href="tel:+78363149923">(83631) 4-99-23</a>; <a href="tel:+78363149927">4-99-27</a>;<br>
          <a href="tel:+78363149951">4-99-51</a>; <a href="tel:+78363149717">4-97-17</a><br>
          E-mail: <a href="mailto:info@vic-mebel.ru">info@vic-mebel.ru</a>,<br>
          <a href="https://www.vic-mebel.ru" target="_blank" rel="noopener noreferrer">www.vic-mebel.ru</a>
        </p>
      </div>
    </div>
  </footer>
</template>
