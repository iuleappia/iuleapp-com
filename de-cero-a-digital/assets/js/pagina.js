(function () {
  var link = (typeof CHECKOUT === "string" ? CHECKOUT : "").trim();
  var precio = (typeof PRECIO === "string" ? PRECIO : "").trim().replace(",", ".");
  var linkOk = /^https:\/\/(pay|go)\.hotmart\.com\/.+/.test(link);
  var precioOk = /^\d+(\.\d{1,2})?$/.test(precio);

  document.querySelectorAll("[data-precio]").forEach(function (e) {
    if (precioOk) { e.textContent = e.getAttribute("data-precio").replace("{p}", precio); e.hidden = false; }
  });

  document.querySelectorAll("a[data-comprar]").forEach(function (a) {
    if (!linkOk) return;
    a.href = link;
    a.addEventListener("click", function () {
      var d = { content_name: "De Cero a Digital", currency: "USD" };
      if (precioOk) d.value = parseFloat(precio);
      if (window.fbq) fbq("track", "InitiateCheckout", d);
      if (window.gtag) gtag("event", "begin_checkout", { currency: "USD", value: d.value, items: [{ item_name: "De Cero a Digital" }] });
    });
  });

  if (!linkOk || !precioOk) {
    var falta = [];
    if (!linkOk) falta.push("o link da Hotmart");
    if (!precioOk) falta.push("o preço");
    var b = document.createElement("div");
    b.className = "pendente";
    b.textContent = "NÃO PUBLICAR AINDA: falta " + falta.join(" e ") + " no arquivo assets/js/config.js";
    document.body.insertBefore(b, document.body.firstChild);
  }

  var barra = document.querySelector(".barra"), hero = document.querySelector(".hero"), oferta = document.querySelector("#comprar");
  function ver() {
    var o = oferta.getBoundingClientRect();
    barra.classList.toggle("ver", hero.getBoundingClientRect().bottom < 0 && !(o.top < innerHeight && o.bottom > 0));
  }
  addEventListener("scroll", ver, { passive: true }); ver();
})();
