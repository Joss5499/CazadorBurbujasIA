const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");


// ==========================
// Canvas
// ==========================

function ajustarCanvas(){

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

}

window.addEventListener("resize", ajustarCanvas);

ajustarCanvas();



// ==========================
// Variables
// ==========================


let puntos = 0;

const marcador =
document.getElementById("points");


marcador.innerText=puntos;



let burbujas=[];

let particulas=[];

let manos=[];





// ==========================
// Crear burbuja
// ==========================


function crearBurbuja(){


    burbujas.push({


        x:Math.random()*canvas.width,

        y:0,

        radio:20+Math.random()*20,

        velocidad:2+Math.random()*4


    });


}



setInterval(crearBurbuja,800);







// ==========================
// Explosión
// ==========================


function explosion(x,y){



    for(let i=0;i<15;i++){


        particulas.push({


            x:x,

            y:y,


            dx:(Math.random()-0.5)*8,

            dy:(Math.random()-0.5)*8,


            vida:40


        });



    }


}







function actualizarParticulas(){



    particulas.forEach(p=>{


        p.x+=p.dx;

        p.y+=p.dy;

        p.vida--;



    });



    particulas =
    particulas.filter(p=>p.vida>0);


}






function dibujarParticulas(){



    particulas.forEach(p=>{


        ctx.beginPath();


        ctx.arc(

            p.x,

            p.y,

            5,

            0,

            Math.PI*2

        );


        ctx.fillStyle="yellow";

        ctx.fill();


    });


}







// ==========================
// Burbujas
// ==========================


function actualizarBurbujas(){



    burbujas.forEach(b=>{


        b.y+=b.velocidad;


    });



    burbujas =
    burbujas.filter(b=>b.y<canvas.height+50);


}






function dibujarBurbujas(){



    burbujas.forEach(b=>{


        ctx.beginPath();


        ctx.arc(

            b.x,

            b.y,

            b.radio,

            0,

            Math.PI*2

        );


        ctx.fillStyle="cyan";

        ctx.fill();



    });


}






// ==========================
// Colisiones
// ==========================


function distancia(a,b,c,d){


return Math.sqrt(

(c-a)**2+

(d-b)**2

);


}





function revisarColisiones(){



    manos.forEach(mano=>{



        [8,12].forEach(i=>{


            let dedo=mano[i];

            if(!dedo)return;



            let x=dedo.x*canvas.width;

            let y=dedo.y*canvas.height;



            burbujas.forEach(b=>{


                if(

                distancia(
                    x,
                    y,
                    b.x,
                    b.y
                )
                <=b.radio

                ){


                    explosion(
                        b.x,
                        b.y
                    );


                    puntos+=10;

                    marcador.innerText=puntos;



                    b.y=canvas.height+100;


                }


            });



        });


    });



}








// ==========================
// MediaPipe
// ==========================



const hands=new Hands({


locateFile:(file)=>{


return `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`;


}


});



hands.setOptions({

maxNumHands:2,

modelComplexity:1,

minDetectionConfidence:0.7,

minTrackingConfidence:0.7


});




hands.onResults(r=>{


manos=r.multiHandLandmarks || [];


});





const video=
document.getElementById("video");



const camera =
new Camera(video,{


onFrame:async()=>{


await hands.send({

image:video

});


},


width:1280,

height:720


});



camera.start();







// ==========================
// Dedos
// ==========================


function dibujarDedos(){


manos.forEach(mano=>{


[8,12].forEach(i=>{


let p=mano[i];


let x=p.x*canvas.width;

let y=p.y*canvas.height;



ctx.beginPath();


ctx.arc(
x,
y,
12,
0,
Math.PI*2
);



ctx.fillStyle="lime";

ctx.fill();



});



});


}








// ==========================
// LOOP
// ==========================



function juego(){



ctx.clearRect(

0,

0,

canvas.width,

canvas.height

);



actualizarBurbujas();

actualizarParticulas();


revisarColisiones();



dibujarBurbujas();

dibujarParticulas();

dibujarDedos();




requestAnimationFrame(juego);



}



juego();