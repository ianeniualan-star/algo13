let num1=0, num2=0, media=0;

alert("vamos calcular sua média");

num1=parseInt(prompt("digite sua primeira nota."));
num2=parseInt(prompt("digite sua segunda nota."));

media=(num1+num2)/2;


if(media<=4.5){document.getElementById("resultado").innerHTML= "reprovado: "  +media } 

else if(media>=4.6,media<=5.9){document.getElementById("resultado").innerHTML= "aprovado pela média: "  +media }

else if(media>=6,media<=9.9){document.getElementById("resultado").innerHTML= "aprovado, acima da média: "  +media }

else if(media==10){document.getElementById("resultado").innerHTML= "aprovado com média máxima, parabéns: "  +media }

else{{document.getElementById("resultado").innerHTML= "nota invalida!"}}