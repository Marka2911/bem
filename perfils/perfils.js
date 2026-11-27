const targetesPerfil = document.querySelectorAll(".targetaperfil__wrapper");
targetesPerfil.forEach((targeta) => {
    /** @type {HTMLButtonElement} */
  const button = targeta.querySelector(".targetaperfil__boto");
  button.addEventListener("click", () => {
    console.log("estas entrant?")
    const nRand = getRandomInt(1, 10000);
    /** @type {HTMLImageElement} */
    const imatge = targeta.querySelector(".targetaperfil__imatge");
    imatge.src = "https://api.dicebear.com/10.x/avataaars/svg?seed=" + nRand;
  });
});

// article.addEventListener("click", () => {
//     const nRand = getRandomInt(1, 1000);
//     const imatges = document.querySelectorAll(".targetaperfil__imatge")
//     if (imatges.length != 0){
//         /**
//          @type {HTMLImageElement}
//          */
//         let imatge = imatges[0];
//         imatge.src = "https://api.dicebear.com/10.x/avataaars/svg?seed=" + nRand;
//     }
// })

getRandomInt = (min, max) => {
  return Math.random() * max + min;
};
