// Google Analytics IuleApp (não conta visitas quando a página é aberta direto do computador)
window.dataLayer = window.dataLayer || [];
function gtag(){ dataLayer.push(arguments); }
if (location.protocol !== "file:") {
  var gaScript = document.createElement("script");
  gaScript.async = true;
  gaScript.src = "https://www.googletagmanager.com/gtag/js?id=G-ZJWSWYP3T8";
  document.head.appendChild(gaScript);
  gtag("js", new Date());
  gtag("config", "G-ZJWSWYP3T8");
}
