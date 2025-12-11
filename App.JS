// let boxes=document.querySelectorAll(".box");
// let resetbtn=document.querySelector("#reset-btn");

// let turnO= true;//playerX, playerO
//This means O will be printed on our button

//let us create a simple 1D array
// let arr=["apple","banana","papaya"];

//let array2--2D array 
// let arr2=[["apple","banana","papaya"],["potato","ginger"],["pants","shirts"]];

// let boxes=document.querySelectorAll(".box");
// let resetbtn=document.querySelector("#reset-btn");

// let turnO= true;//playerX, playerO

// const winpatterns =[
//     [0,1,2],
//     [0,3,6],
//     [0,4,8],
//     [1,4,7],
//     [2,4,6],
//     [2,5,8],
//     [3,4,5],
//     [6,7,8]
// ]

// // To add eventListeners on all the boxes

// boxes.forEach((box)=>{
//     box.addEventListener("click",()=>{
//         console.log("box was clicked");
//     })
// })

// let boxes=document.querySelectorAll(".box");
// let resetbtn=document.querySelector("#reset-btn");

// let turnO= true;//playerX, playerO

// const winpatterns =[
//     [0,1,2],
//     [0,3,6],
//     [0,4,8],
//     [1,4,7],
//     [2,4,6],
//     [2,5,8],
//     [3,4,5],
//     [6,7,8]
// ]

// // To add eventListeners on all the boxes

// boxes.forEach((box)=>{
//     box.addEventListener("click",()=>{
//         console.log("box was clicked");
//         box.innerText="ABCD";
//     })
// })

// let boxes=document.querySelectorAll(".box");
// let resetbtn=document.querySelector("#reset-btn");

// let turnO= true;//playerX, playerO

// const winpatterns =[
//     [0,1,2],
//     [0,3,6],
//     [0,4,8],
//     [1,4,7],
//     [2,4,6],
//     [2,5,8],
//     [3,4,5],
//     [6,7,8]
// ]

// // To add eventListeners on all the boxes

// boxes.forEach((box)=>{
//     box.addEventListener("click",()=>{
//         console.log("box was clicked");
//         if(turnO) { //playerOturn--we can give as turnO or turn===O 
//             box.innerText="O";
//             turnO=false;
//         }else { //playerXturn
//             box.innerText="X";
//             turnO=true; //after playerX turn next turn will be playerO
//         }
//     })
// })

// let boxes=document.querySelectorAll(".box");
// let resetbtn=document.querySelector("#reset-btn");

// let turnO= true;//playerX, playerO

// const winpatterns =[
//     [0,1,2],
//     [0,3,6],
//     [0,4,8],
//     [1,4,7],
//     [2,4,6],
//     [2,5,8],
//     [3,4,5],
//     [6,7,8]
// ]

// // To add eventListeners on all the boxes

// boxes.forEach((box)=>{
//     box.addEventListener("click",()=>{
//         console.log("box was clicked");
//         if(turnO) { //playerOturn--we can give as turnO or turn===O 
//             box.innerText="O";
//             turnO=false;
//         }else { //playerXturn
//             box.innerText="X";
//             turnO=true; //after playerX turn next turn will be playerO
//         }
//         box.disabled=true;

//         checkwinner();
//     })
// })

// const checkwinner = ()=>{
//     for(pattern of winpatterns){
//         console.log(pattern);
//     }
// }

// let boxes=document.querySelectorAll(".box");
// let resetbtn=document.querySelector("#reset-btn");

// let turnO= true;//playerX, playerO

// const winpatterns =[
//     [0,1,2],
//     [0,3,6],
//     [0,4,8],
//     [1,4,7],
//     [2,4,6],
//     [2,5,8],
//     [3,4,5],
//     [6,7,8]
// ]

// // To add eventListeners on all the boxes

// boxes.forEach((box)=>{
//     box.addEventListener("click",()=>{
//         console.log("box was clicked");
//         if(turnO) { //playerOturn--we can give as turnO or turn===O 
//             box.innerText="O";
//             turnO=false;
//         }else { //playerXturn
//             box.innerText="X";
//             turnO=true; //after playerX turn next turn will be playerO
//         }
//         box.disabled=true;

//         checkwinner();
//     })
// })

// const checkwinner = ()=>{
//     for(let pattern of winpatterns){
//         console.log(pattern[0], pattern[1], pattern[2]);
//     }
// }

// let boxes=document.querySelectorAll(".box");
// let resetbtn=document.querySelector("#reset-btn");

// let turnO= true;//playerX, playerO

// const winpatterns =[
//     [0,1,2],
//     [0,3,6],
//     [0,4,8],
//     [1,4,7],
//     [2,4,6],
//     [2,5,8],
//     [3,4,5],
//     [6,7,8]
// ]

// // To add eventListeners on all the boxes

// boxes.forEach((box)=>{
//     box.addEventListener("click",()=>{
//         console.log("box was clicked");
//         if(turnO) { //playerOturn--we can give as turnO or turn===O 
//             box.innerText="O";
//             turnO=false;
//         }else { //playerXturn
//             box.innerText="X";
//             turnO=true; //after playerX turn next turn will be playerO
//         }
//         box.disabled=true;

//         checkwinner();
//     })
// })

// const checkwinner = ()=>{
//     for(let pattern of winpatterns){
//         console.log(pattern[0], pattern[1], pattern[2]);
//         console.log(boxes[pattern[0]], boxes[pattern[1]], boxes[pattern[2]]);
//     }
// }

// let boxes=document.querySelectorAll(".box");
// let resetbtn=document.querySelector("#reset-btn");

// let turnO= true;//playerX, playerO

// const winpatterns =[
//     [0,1,2],
//     [0,3,6],
//     [0,4,8],
//     [1,4,7],
//     [2,4,6],
//     [2,5,8],
//     [3,4,5],
//     [6,7,8]
// ]

// // To add eventListeners on all the boxes

// boxes.forEach((box)=>{
//     box.addEventListener("click",()=>{
//         console.log("box was clicked");
//         if(turnO) { //playerOturn--we can give as turnO or turn===O 
//             box.innerText="O";
//             turnO=false;
//         }else { //playerXturn
//             box.innerText="X";
//             turnO=true; //after playerX turn next turn will be playerO
//         }
//         box.disabled=true;

//         checkwinner();
//     })
// })

// const checkwinner = ()=>{
//     for(let pattern of winpatterns){
//         console.log(pattern[0], pattern[1], pattern[2]);
//         console.log(boxes[pattern[0]].innerText, boxes[pattern[1]].innerText, boxes[pattern[2]].innerText);
//     }
// }

// let boxes=document.querySelectorAll(".box");
// let resetbtn=document.querySelector("#reset-btn");

// let turnO= true;//playerX, playerO

// const winpatterns =[
//     [0,1,2],
//     [0,3,6],
//     [0,4,8],
//     [1,4,7],
//     [2,4,6],
//     [2,5,8],
//     [3,4,5],
//     [6,7,8]
// ]

// // To add eventListeners on all the boxes

// boxes.forEach((box)=>{
//     box.addEventListener("click",()=>{
//         console.log("box was clicked");
//         if(turnO) { //playerOturn--we can give as turnO or turn===O 
//             box.innerText="O";
//             turnO=false;
//         }else { //playerXturn
//             box.innerText="X";
//             turnO=true; //after playerX turn next turn will be playerO
//         }
//         box.disabled=true;

//         checkwinner();
//     })
// })

// const checkwinner = ()=>{
//     for(let pattern of winpatterns){
//         pos1val=boxes[[pattern[0]]].innerText;
//         pos2val=boxes[[pattern[1]]].innerText;
//         pos3val=boxes[[pattern[2]]].innerText;
//     }
// }

// let boxes=document.querySelectorAll(".box");
// let resetbtn=document.querySelector("#reset-btn");

// let turnO= true;//playerX, playerO

// const winpatterns =[
//     [0,1,2],
//     [0,3,6],
//     [0,4,8],
//     [1,4,7],
//     [2,4,6],
//     [2,5,8],
//     [3,4,5],
//     [6,7,8]
// ]

// // To add eventListeners on all the boxes

// boxes.forEach((box)=>{
//     box.addEventListener("click",()=>{
//         console.log("box was clicked");
//         if(turnO) { //playerOturn--we can give as turnO or turn===O 
//             box.innerText="O";
//             turnO=false;
//         }else { //playerXturn
//             box.innerText="X";
//             turnO=true; //after playerX turn next turn will be playerO
//         }
//         box.disabled=true;

//         checkwinner();
//     });
// });

// const checkwinner = ()=>{
//     for(let pattern of winpatterns){
//         pos1val=boxes[[pattern[0]]].innerText;
//         pos2val=boxes[[pattern[1]]].innerText;
//         pos3val=boxes[[pattern[2]]].innerText;

//         if (pos1val !="" && pos2val !="" && pos3val != ""){
//             if (pos1val === pos2val && pos2val === pos3val){
//                 console.log("winner");
//             }
//         }
//     }
// };

// let boxes=document.querySelectorAll(".box");
// let resetbtn=document.querySelector("#reset-btn");

// let turnO= true;//playerX, playerO

// const winpatterns =[
//     [0,1,2],
//     [0,3,6],
//     [0,4,8],
//     [1,4,7],
//     [2,4,6],
//     [2,5,8],
//     [3,4,5],
//     [6,7,8]
// ]

// // To add eventListeners on all the boxes

// boxes.forEach((box)=>{
//     box.addEventListener("click",()=>{
//         console.log("box was clicked");
//         if(turnO) { //playerOturn--we can give as turnO or turn===O 
//             box.innerText="O";
//             turnO=false;
//         }else { //playerXturn
//             box.innerText="X";
//             turnO=true; //after playerX turn next turn will be playerO
//         }
//         box.disabled=true;

//         checkwinner();
//     });
// });

// const checkwinner = ()=>{
//     for(let pattern of winpatterns){
//         pos1val=boxes[[pattern[0]]].innerText;
//         pos2val=boxes[[pattern[1]]].innerText;
//         pos3val=boxes[[pattern[2]]].innerText;

//         if (pos1val !="" && pos2val !="" && pos3val != ""){
//             if (pos1val === pos2val && pos2val === pos3val){
//                 console.log("winner",pos3val);
//             }
//         }
//     }
// };

// let boxes=document.querySelectorAll(".box");
// let resetbtn=document.querySelector("#reset-btn");
// let newbtn=document.querySelector("new-btn");
// let msgcontainer=document.querySelector(".msg-container");
// let msg=document.querySelector("#msg");

// let turnO= true;//playerX, playerO

// const winpatterns =[
//     [0,1,2],
//     [0,3,6],
//     [0,4,8],
//     [1,4,7],
//     [2,4,6],
//     [2,5,8],
//     [3,4,5],
//     [6,7,8]
// ]

// // To add eventListeners on all the boxes

// boxes.forEach((box)=>{
//     box.addEventListener("click",()=>{
//         console.log("box was clicked");
//         if(turnO) { //playerOturn--we can give as turnO or turn===O 
//             box.innerText="O";
//             turnO=false;
//         }else { //playerXturn
//             box.innerText="X";
//             turnO=true; //after playerX turn next turn will be playerO
//         }
//         box.disabled=true;
//         checkwinner();
//     });
// });

// const showwinner=(winner)=>{
//     msg.innerText=`congratulations, winner is ${winner}`;
//     msgcontainer.classList.remove("hide");
// }
// const checkwinner = ()=>{
//     for(let pattern of winpatterns){
//         pos1val=boxes[[pattern[0]]].innerText;
//         pos2val=boxes[[pattern[1]]].innerText;
//         pos3val=boxes[[pattern[2]]].innerText;

//         if (pos1val !="" && pos2val !="" && pos3val != ""){
//             if (pos1val === pos2val && pos2val === pos3val){
//                 console.log("winner",pos3val);
//                 showwinner(pos3val);
//             }
//         }
//     }
// };

// let boxes=document.querySelectorAll(".box");
// let resetbtn=document.querySelector("#reset-btn");
// let newbtn=document.querySelector("new-btn");
// let msgcontainer=document.querySelector(".msg-container");
// let msg=document.querySelector("#msg");

// let turnO= true;//playerX, playerO

// const winpatterns =[
//     [0,1,2],
//     [0,3,6],
//     [0,4,8],
//     [1,4,7],
//     [2,4,6],
//     [2,5,8],
//     [3,4,5],
//     [6,7,8]
// ]

// const ResetGame=()=>{
//     turnO=true;
// }

// // To add eventListeners on all the boxes

// boxes.forEach((box)=>{
//     box.addEventListener("click",()=>{
//         console.log("box was clicked");
//         if(turnO) { //playerOturn--we can give as turnO or turn===O 
//             box.innerText="O";
//             turnO=false;
//         }else { //playerXturn
//             box.innerText="X";
//             turnO=true; //after playerX turn next turn will be playerO
//         }
//         box.disabled=true;
//         checkwinner();
//     });
// });

// const disableboxes=()=>{
//     for(let box of boxes){
//         box.disabled=true;
//     }
// }
// const showwinner=(winner)=>{
//     msg.innerText=`congratulations, winner is ${winner}`;
//     msgcontainer.classList.remove("hide");
//     disableboxes();
// }
// const checkwinner = ()=>{
//     for(let pattern of winpatterns){
//         pos1val=boxes[[pattern[0]]].innerText;
//         pos2val=boxes[[pattern[1]]].innerText;
//         pos3val=boxes[[pattern[2]]].innerText;

//         if (pos1val !="" && pos2val !="" && pos3val != ""){
//             if (pos1val === pos2val && pos2val === pos3val){
//                 console.log("winner",pos3val);
//                 showwinner(pos3val);
//             }
//         }
//     }
// };

// let boxes=document.querySelectorAll(".box");
// let resetbtn=document.querySelector("#reset-btn");
// let newbtn=document.querySelector("new-btn");
// let msgcontainer=document.querySelector(".msg-container");
// let msg=document.querySelector("#msg");

// let turnO= true;//playerX, playerO

// const winpatterns =[
//     [0,1,2],
//     [0,3,6],
//     [0,4,8],
//     [1,4,7],
//     [2,4,6],
//     [2,5,8],
//     [3,4,5],
//     [6,7,8]
// ]

// const ResetGame=()=>{
//     turnO=true;
//     enableboxes();
// }

// // To add eventListeners on all the boxes

// boxes.forEach((box)=>{
//     box.addEventListener("click",()=>{
//         console.log("box was clicked");
//         if(turnO) { //playerOturn--we can give as turnO or turn===O 
//             box.innerText="O";
//             turnO=false;
//         }else { //playerXturn
//             box.innerText="X";
//             turnO=true; //after playerX turn next turn will be playerO
//         }
//         box.disabled=true;
//         checkwinner();
//     });
// });

// const disableboxes=()=>{
//     for(let box of boxes){
//         box.disabled=true;
//     }
// }

// const enableboxes=()=>{
//     for(let box of boxes){
//         box.disabled=false;
//     }
// }
// const showwinner=(winner)=>{
//     msg.innerText=`congratulations, winner is ${winner}`;
//     msgcontainer.classList.remove("hide");
//     disableboxes();
// }
// const checkwinner = ()=>{
//     for(let pattern of winpatterns){
//         pos1val=boxes[[pattern[0]]].innerText;
//         pos2val=boxes[[pattern[1]]].innerText;
//         pos3val=boxes[[pattern[2]]].innerText;

//         if (pos1val !="" && pos2val !="" && pos3val != ""){
//             if (pos1val === pos2val && pos2val === pos3val){
//                 console.log("winner",pos3val);
//                 showwinner(pos3val);
//             }
//         }
//     }
// };

// let boxes=document.querySelectorAll(".box");
// let resetbtn=document.querySelector("#Reset-btn");
// let newgamebtn=document.querySelector("#new-btn");
// let msgcontainer=document.querySelector(".msg-container");
// let msg=document.querySelector("#msg");

// let turnO= true;//playerX, playerO

// const winpatterns =[
//     [0,1,2],
//     [0,3,6],
//     [0,4,8],
//     [1,4,7],
//     [2,4,6],
//     [2,5,8],
//     [3,4,5],
//     [6,7,8]
// ]

// const ResetGame=()=>{
//     turnO=true;
//     enableboxes();
//     msgcontainer.classList.add("hide");
// }

// // To add eventListeners on all the boxes

// boxes.forEach((box)=>{
//     box.addEventListener("click",()=>{
//         console.log("box was clicked");
//         if(turnO) { //playerOturn--we can give as turnO or turn===O 
//             box.innerText="O";
//             turnO=false;
//         }else { //playerXturn
//             box.innerText="X";
//             turnO=true; //after playerX turn next turn will be playerO
//         }
//         box.disabled=true;
//         checkwinner();
//     });
// });

// const disableboxes=()=>{
//     for(let box of boxes){
//         box.disabled=true;
//     }
// }

// const enableboxes=()=>{
//     for(let box of boxes){
//         box.disabled=false;
//         box.innerText="";
//     }
// }
// const showwinner=(winner)=>{
//     msg.innerText=`congratulations, winner is ${winner}`;
//     msgcontainer.classList.remove("hide");
//     disableboxes();
// }
// const checkwinner = ()=>{
//     for(let pattern of winpatterns){
//         pos1val=boxes[[pattern[0]]].innerText;
//         pos2val=boxes[[pattern[1]]].innerText;
//         pos3val=boxes[[pattern[2]]].innerText;

//         if (pos1val !="" && pos2val !="" && pos3val != ""){
//             if (pos1val === pos2val && pos2val === pos3val){
//                 console.log("winner",pos3val);
//                 showwinner(pos3val);
//             }
//         }
//     }
// };

// newgamebtn.addEventListener("click",ResetGame);
// resetbtn.addEventListener("click",ResetGame);

let boxes=document.querySelectorAll(".box");
let resetbtn=document.querySelector("#Reset-btn");
let newgamebtn=document.querySelector("#new-btn");
let msgcontainer=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");

let turnO= true;//playerX, playerO

const winpatterns =[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,4,6],
    [2,5,8],
    [3,4,5],
    [6,7,8]
]

const ResetGame=()=>{
    turnO=true;
    enableboxes();
    msgcontainer.classList.add("hide");
}

// To add eventListeners on all the boxes

boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        if(turnO) { //playerOturn--we can give as turnO or turn===O 
            box.innerText="O";
            turnO=false;
        }else { //playerXturn
            box.innerText="X";
            turnO=true; //after playerX turn next turn will be playerO
        }
        box.disabled=true;
        checkwinner();
    });
});

const disableboxes=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
}

const enableboxes=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
}
const showwinner=(winner)=>{
    msg.innerText=`congratulations, winner is ${winner}`;
    msgcontainer.classList.remove("hide");
    disableboxes();
}
const checkwinner = ()=>{
    for(let pattern of winpatterns){
        pos1val=boxes[[pattern[0]]].innerText;
        pos2val=boxes[[pattern[1]]].innerText;
        pos3val=boxes[[pattern[2]]].innerText;

        if (pos1val !="" && pos2val !="" && pos3val != ""){
            if (pos1val === pos2val && pos2val === pos3val){
                showwinner(pos3val);
            }
        }
    }
};

newgamebtn.addEventListener("click",ResetGame);
resetbtn.addEventListener("click",ResetGame);