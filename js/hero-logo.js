{
  const hero = document.querySelector(".hero");
  const top = hero.querySelector(".top");
  const positionLogo = () => {
    const imageWidth = Math.max(hero.clientWidth, (hero.clientHeight * 1920) / 1327);
    const scale = imageWidth / 1920;
    const imageTop = (hero.clientHeight - 1327 * scale) / 2;
    top.style.setProperty(
      "--logo-x",
      245 * scale + hero.getBoundingClientRect().left - top.getBoundingClientRect().left + "px",
    );
    top.style.setProperty(
      "--logo-y",
      imageTop + 445 * scale + hero.getBoundingClientRect().top - top.getBoundingClientRect().top + "px",
    );
    top.style.setProperty("--logo-width", Math.min(320, 500 * scale) + "px");
  };
  new ResizeObserver(positionLogo).observe(hero);
  positionLogo();
}
