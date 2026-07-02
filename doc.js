* {
  margin: 0px;
  padding: 0px;
}

@font-face {
  font-family: "Firacode";
  src: url(assets/FiraCode.ttf);
}

@font-face {
  font-family: "Atkinson";
  src: url(assets/Atkinson.ttf);
}


@font-face {
  font-family: "LibreBaskerville";
  src: url(assets/Libre_Baskerville/LibreBaskerville-Bold.ttf);
  src: url(assets/Libre_Baskerville/LibreBaskerville-Italic.ttf);
}

/* mobile first */
body {
  color: rgb(255, 255, 255);
  background-color: #1B2632;
}

section {
  background-color: #708c9d;
  color: rgb(255, 255, 255);
  grid-template-columns: auto;
  grid-auto-rows: auto;
  grid-area:
    "item1"
    "item2"
    "item3"
    "item4"
    "item5"
    "item6"
    "item7"
    "footer"
  ;
}

.item {
  color: white;
}

.item1 {
  display: flex;
  justify-content: space-around;
  margin-bottom: 100px;
  margin-top: 60px;

}

.item2 {
  grid-area: item2;
  margin-top: 60px;
}

.item3 {
  grid-area: item3;
}

.item4 {
  grid-area: item4;
}

.item5 {
  grid-area: item5;
}

.item6 {
  grid-area: item6;

}

.item7 {
  grid-area: item7;
  font-family: "LibreBaskerville";
  font-weight: 300;
  font-size: 28px;
  display: flex;
  justify-content: center;
  padding-top: 28px;
  margin-bottom: 42px;
}

footer {
  display: flex;
  justify-content: center;
  font-size: 28px;
  padding: 20px;

}

/* section */
nav {
  width: 100%;
  height: 50px;
  display: flex;
  flex-direction: row;
  justify-content: flex-end;
}

.link {
  margin-left: 10px;
  text-decoration: none;
  color: rgb(255, 255, 255);
  font-size: 15px;
  font-family: "Atkinson";
  padding: 10px;
}

h1 {
  font-size: 18px;
  font-family: "Atkinson";
  font-weight: 500;
  padding-top: 10px;
  padding-left: 10px;
  padding-bottom: 5px;
}

p {
  font-size: 15px;
  font-weight: 100;
  padding-top: 10px;
  padding-left: 10px;
  font-family: "Atkinson";
  text-align: left justify;
}

/* banner*/

.item {
  background-image: url(assets/img/img_banner.avif);
}

.title {
  font-family: "LibreBaskerville";
  font-weight: 300;
  letter-spacing: -1px;
  font-size: 48px;
  display: flex;
  justify-content: center;
  padding-top: 140px;
}

.title2 {
  font-weight: 300;
  letter-spacing: -1px;
  font-family: "Atkinson";
  font-size: 15px;
  display: flex;
  justify-content: center;

}

.centerbutton {
  display: flex;
  justify-content: center;
  margin-top: 100px;
  padding-bottom: 50px;

}

button {
  color: rgb(255, 255, 255);
  border-style: none;
  padding: 12px;
  background-color: unset;
  border: 1px solid white;
  border-radius: 30px;
}

/* section 2 */
.photo {
  width: 45%;
  height: 100%;
  border-radius: 5px;
  border-right: 20px solid rgb(255, 255, 255);
  border-left:20px solid rgb(246, 246, 251) ;
  border-top: 20px solid rgb(255, 255, 255);
  border-bottom: 60px solid rgb(246, 246, 251) ;
  box-shadow: rgba(50, 50, 93, 0.25) 0px 2px 5px -1px, rgba(0, 0, 0, 0.3) 0px 1px 3px -1px;
}


li {
  font-size: 15px;
  font-family: "Atkinson";
  padding-left: 10px;
  font-weight: 100;
  list-style: none;

}

.lista {
  padding-top: 10px;
}




.button2 {
  color: rgb(0, 0, 0);
  border-style: none;
  padding: 12px;
  background-color: unset;
  border: 1px solid rgb(0, 0, 0);
  border-radius: 30px;
}

.titlegallery{
  margin-top: 40px;
  margin-bottom: 100px;
  font-family: "Atkinson";
  text-align: center;
  font-weight: 500;
  font-size: 22px;

}

.gallery {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 40px;
  margin-bottom: 80px;
  gap: 20px;
}

.imagem1 {
  display: flex;
  flex-wrap: wrap;
  align-content: center;
  justify-content: center;
  flex-direction: column;
  background-color: #ffffff;
  width: 80%;
  height: 300px;
  border-radius: 8px;
  border: 2px solid rgb(140, 130, 130);

}

.imgpro{
  display: flex;
  align-items: flex-end;
  justify-content: center;
  width: 96%;
  height: 200px;
  margin: 5px;
  border-radius: 8px;
}

/*icones links*/
.icones {
  margin-top: 10px;
  margin-left: 20px;
}

.linkicon {
  color: white;
  text-decoration: none;
  margin-left: 5px;
}

.icon2 {
  width: 20px;
  padding: 10px;
  opacity: 1;

}

.icon2:hover {
  transition: 0.35s;
  opacity: 0.26;
}






/* x small */
@media (min-width:401px) {

  section {
    display: grid;
    grid-template-columns: 3fr 3fr;
    grid-template-rows: auto;
    grid-template-areas:
      "item"
      "item1"
      "item2"
      "item3"
      "item4"
      "item5"
      "item6"
      "item7"
      "footer"
    ;
  }

  .item {
    grid-area: item;
    grid-column-start: 1;
    grid-column-end: 3;
    grid-row-start: 1;
    grid-row-end: 2;

  }

  .item1 {
    width: 100%;
    grid-column-start: 2;
    grid-column-end: 3;
    grid-row-start: 2;
    grid-row-end: 4;
  }

  .item2 {
    grid-area: item2;
    margin-left: 20px;
    grid-column-start: 1;
    grid-column-end: 2;
    grid-row-start: 2;
    grid-row-end: 3;

  }

  .item3 {
    grid-area: item3;
    margin-left: 20px;
    grid-column-start: 1;
    grid-column-end: 2;
    grid-row-start: 3;
    grid-row-end: 4;

  }

  .item4 {
    grid-area: item4;
    margin-left: 20px;
    grid-column-start: 1;
    grid-column-end: 2;
    grid-row-start: 4;
    grid-row-end: 5;

  }

  .item5 {
    grid-area: item5;
    grid-column-start: 2;
    grid-column-end: 3;
    grid-row-start: 4;
    grid-row-end: 5;

  }

  .item6 {
    grid-area: item6;
    grid-column-start: 1;
    grid-column-end: 3;
    grid-row-start: 5;
    grid-row-end: 6;

  }

  .item7 {
    grid-area: item7;
    grid-column-start: 1;
    grid-column-end: 3;
    grid-row-start: 6;
    grid-row-end: 7;
    font-family: "LibreBaskerville";
    font-weight: 300;
    font-size: 28px;
    display: flex;
    justify-content: center;
    padding-top: 28px;
    margin-bottom: 42px;
  }

  footer {
    grid-area: footer;
    grid-column-start: 1;
    grid-column-end: 3;
    grid-row-start: 7;
    grid-row-end: 8;


  }

  .title {
    font-family: "LibreBaskerville";
    font-weight: 300;
    letter-spacing: -1px;
    font-size: 48px;
    display: flex;
    justify-content: center;
    padding-top: 140px;
  }

  .title2 {
    font-weight: 300;
    letter-spacing: -1px;
    font-family: "Atkinson";
    font-size: 15px;
    display: flex;
    justify-content: center;

  }

  .titlegallery{
    margin-top: 40px;
    margin-bottom: 40px;
    font-family: "Atkinson";
    text-align: center;
    font-weight: 500;
    font-size: 22px;

  }

  .gallery {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-left: 10px;
    margin-right: 10px;
    margin-top: 40px;
    gap: 20px;
  }

}

/* small */
@media (min-width:576px) {
  section {
    display: grid;
    grid-template-columns: 3fr 3fr;
    grid-template-rows: auto;
    grid-template-areas:
      "item"
      "item1"
      "item2"
      "item3"
      "item4"
      "item5"
      "item6"
      "item7"
      "footer"
    ;
  }

  .item {
    grid-area: item;
    grid-column-start: 1;
    grid-column-end: 3;
    grid-row-start: 1;
    grid-row-end: 2;

  }

  .item1 {
    grid-column-start: 2;
    grid-column-end: 3;
    grid-row-start: 2;
    grid-row-end: 4;
  }

  .item2 {
    grid-area: item2;
    margin-left: 40px;
    grid-column-start: 1;
    grid-column-end: 2;
    grid-row-start: 2;
    grid-row-end: 3;

  }

  .item3 {
    grid-area: item3;
    margin-left: 40px;
    grid-column-start: 1;
    grid-column-end: 2;
    grid-row-start: 3;
    grid-row-end: 4;

  }

  .item4 {
    grid-area: item4;
    margin-left: 40px;
    grid-column-start: 1;
    grid-column-end: 2;
    grid-row-start: 4;
    grid-row-end: 5;


  }

  .item5 {
    grid-area: item5;
    grid-column-start: 2;
    grid-column-end: 3;
    grid-row-start: 4;
    grid-row-end: 5;


  }

  .item6 {
    grid-area: item6;
    grid-column-start: 1;
    grid-column-end: 3;
    grid-row-start: 5;
    grid-row-end: 6;

  }

  .item7 {
    grid-area: item7;
    grid-column-start: 1;
    grid-column-end: 3;
    grid-row-start: 6;
    grid-row-end: 7;
    font-family: "LibreBaskerville";
    font-weight: 300;
    font-size: 28px;
    display: flex;
    justify-content: center;
    padding-top: 28px;
    margin-bottom: 42px;
  }

  footer {
    grid-area: footer;
    grid-column-start: 1;
    grid-column-end: 3;
    grid-row-start: 7;
    grid-row-end: 8;


  }

  .title {
    font-family: "LibreBaskerville";
    font-weight: 300;
    letter-spacing: -1px;
    font-size: 48px;
    display: flex;
    justify-content: center;
    padding-top: 140px;
  }

  .title2 {
    font-weight: 300;
    letter-spacing: -1px;
    font-family: "Atkinson";
    font-size: 15px;
    display: flex;
    justify-content: center;

  }

  .gallery {
    display: grid;
    grid-template-columns: 50% 50%;
    grid-template-rows: auto;
    justify-items: center;
    margin-left: 10px;
    margin-right: 10px;
    margin-top: 40px;
    gap: 20px;
  }


}

/* medium */
@media (min-width:768px) {
  section {
    display: grid;
    grid-template-columns: 3fr 3fr;
    grid-template-rows: auto;
    grid-template-areas:
      "item"
      "item1"
      "item2"
      "item3"
      "item4"
      "item5"
      "item6"
      "item7"
      "footer"
    ;
  }

  .item {
    grid-area: item;
    grid-column-start: 1;
    grid-column-end: 3;
    grid-row-start: 1;
    grid-row-end: 2;

  }

  .item1 {
    grid-column-start: 2;
    grid-column-end: 3;
    grid-row-start: 2;
    grid-row-end: 4;
  }

  .item2 {
    grid-area: item2;
    margin-left: 60px;
    grid-column-start: 1;
    grid-column-end: 2;
    grid-row-start: 2;
    grid-row-end: 3;

  }

  .item3 {
    grid-area: item3;
    margin-left: 60px;
    grid-column-start: 1;
    grid-column-end: 2;
    grid-row-start: 3;
    grid-row-end: 4;

  }

  .item4 {
    grid-area: item4;
    margin-left: 60px;
    grid-column-start: 1;
    grid-column-end: 2;
    grid-row-start: 4;
    grid-row-end: 5;


  }

  .item5 {
    grid-area: item5;
    grid-column-start: 2;
    grid-column-end: 3;
    grid-row-start: 4;
    grid-row-end: 5;


  }

  .item6 {
    grid-area: item6;
    grid-column-start: 1;
    grid-column-end: 3;
    grid-row-start: 5;
    grid-row-end: 6;

  }

  .item7 {
    grid-area: item7;
    grid-column-start: 1;
    grid-column-end: 3;
    grid-row-start: 6;
    grid-row-end: 7;
    font-family: "LibreBaskerville";
    font-weight: 300;
    font-size: 28px;
    display: flex;
    justify-content: center;
    padding-top: 28px;
    margin-bottom: 42px;
  }

  footer {
    grid-area: footer;
    grid-column-start: 1;
    grid-column-end: 3;
    grid-row-start: 7;
    grid-row-end: 8;


  }

  .title {
    font-family: "LibreBaskerville";
    font-weight: 300;
    letter-spacing: -1px;
    font-size: 48px;
    display: flex;
    justify-content: center;
    padding-top: 140px;
  }

  .title2 {
    font-weight: 300;
    letter-spacing: -1px;
    font-family: "Atkinson";
    font-size: 15px;
    display: flex;
    justify-content: center;

  }

  .gallery {
    display: grid;
    grid-template-columns: 50% 50%;
    grid-template-rows: auto;
    justify-items: center;
    margin-left: 10px;
    margin-right: 10px;
    margin-top: 40px;
    gap: 20px;
  }


}

/* large */
@media (min-width:992px) {
  section {
    background-color: #708c9d;
    display: grid;
    grid-template-columns: 3fr 3fr;
    grid-template-rows: auto;
    grid-template-areas:
      "item"
      "item1"
      "item2"
      "item3"
      "item4"
      "item5"
      "item6"
      "item7"
      "footer"
    ;
  }

  .item {
    grid-area: item;
    grid-column-start: 1;
    grid-column-end: 3;
    grid-row-start: 1;
    grid-row-end: 2;

  }

  .item1 {
    grid-column-start: 2;
    grid-column-end: 3;
    grid-row-start: 2;
    grid-row-end: 4;
  }

  .item2 {
    grid-area: item2;
    margin-left: 80px;
    grid-column-start: 1;
    grid-column-end: 2;
    grid-row-start: 2;
    grid-row-end: 3;

  }

  .item3 {
    grid-area: item3;
    margin-left: 80px;
    grid-column-start: 1;
    grid-column-end: 2;
    grid-row-start: 3;
    grid-row-end: 4;

  }

  .item4 {
    grid-area: item4;
    margin-left: 80px;
    grid-column-start: 1;
    grid-column-end: 2;
    grid-row-start: 4;
    grid-row-end: 5;


  }

  .item5 {
    grid-area: item5;
    grid-column-start: 2;
    grid-column-end: 3;
    grid-row-start: 4;
    grid-row-end: 5;


  }

  .item6 {
    grid-area: item6;
    grid-column-start: 1;
    grid-column-end: 3;
    grid-row-start: 5;
    grid-row-end: 6;

  }

  .item7 {
    grid-area: item7;
    grid-column-start: 1;
    grid-column-end: 3;
    grid-row-start: 6;
    grid-row-end: 7;
    font-family: "LibreBaskerville";
    font-weight: 300;
    font-size: 28px;
    display: flex;
    justify-content: center;
    padding-top: 28px;
    margin-bottom: 42px;
  }

  footer {
    grid-area: footer;
    grid-column-start: 1;
    grid-column-end: 3;
    grid-row-start: 7;
    grid-row-end: 8;


  }

  .title {
    font-family: "LibreBaskerville";
    font-weight: 300;
    letter-spacing: -1px;
    font-size: 48px;
    display: flex;
    justify-content: center;
    padding-top: 140px;
  }

  .gallery {
    display: grid;
    grid-template-columns: 50% 50%;
    grid-template-rows: auto;
    justify-items: center;
    margin-left: 10px;
    margin-right: 10px;
    margin-top: 40px;
    gap: 20px;
  }
  

}

/* extra large */
@media (min-width:1100px) {
  section {
    background-color: #708c9d;
    color: rgb(255, 255, 255);
    display: grid;
    grid-template-columns: 3fr 3fr;
    grid-template-rows: auto;
    grid-template-areas:
      "item"
      "item1"
      "item2"
      "item3"
      "item4"
      "item5"
      "item6"
      "item7"
      "footer"
    ;
  }

  .item {
    grid-area: item;
    height: 650px;
    grid-column-start: 1;
    grid-column-end: 3;
    grid-row-start: 1;
    grid-row-end: 2;

  }

  .item1 {
    grid-column-start: 2;
    grid-column-end: 3;
    grid-row-start: 2;
    grid-row-end: 4;
  }

  .item2 {
    grid-area: item2;
    margin-left: 100px;
    grid-column-start: 1;
    grid-column-end: 2;
    grid-row-start: 2;
    grid-row-end: 3;

  }

  .item3 {
    grid-area: item3;
    margin-left: 100px;
    grid-column-start: 1;
    grid-column-end: 2;
    grid-row-start: 3;
    grid-row-end: 4;

  }

  .item4 {
    grid-area: item4;
    margin-left: 100px;
    grid-column-start: 1;
    grid-column-end: 2;
    grid-row-start: 4;
    grid-row-end: 5;


  }

  .item5 {
    grid-area: item5;
    grid-column-start: 2;
    grid-column-end: 3;
    grid-row-start: 4;
    grid-row-end: 5;


  }

  .item6 {
    grid-area: item6;
    grid-column-start: 1;
    grid-column-end: 3;
    grid-row-start: 5;
    grid-row-end: 6;

  }

  .item7 {
    grid-area: item7;
    grid-column-start: 1;
    grid-column-end: 3;
    grid-row-start: 6;
    grid-row-end: 7;
    font-family: "LibreBaskerville";
    font-weight: 300;
    font-size: 28px;
    display: flex;
    justify-content: center;
    padding-top: 28px;
    margin-bottom: 42px;
  }

  footer {
    grid-area: footer;
    grid-column-start: 1;
    grid-column-end: 3;
    grid-row-start: 7;
    grid-row-end: 8;


  }

  p{
    font-size: 22px;
  }

  .title {
    font-family: "LibreBaskerville";
    font-weight: 300;
    letter-spacing: -1px;
    font-size: 78px;
    color: white;
    display: flex;
    justify-content: center;
    padding-top: 140px;
  }

  .title2 {
    color: white;
    font-weight: 400;
    letter-spacing: -1px;
    font-family: "Atkinson";
    font-size: 25px;
    margin-left: 280px;
    display: flex;
    justify-content: center;

  }

  .centerbutton {
    display: flex;
    justify-content: center;
    margin-top: 180px;
    padding-bottom: 50px;

  }

  .titlegallery {
    margin-top: 80px;
    margin-bottom: 100px;
    font-size: 28px;
    text-align: center;
  }

  .gallery {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    grid-template-rows: auto;
    justify-items: center;
    margin-top: 40px;
    gap: 20px;
  }

}