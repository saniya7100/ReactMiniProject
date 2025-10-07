import { useState } from "react"  
export default function  LudoBoard() {
  let [moves, setMoves] = useState({
    blue:0,red:0,yellow:0,green:0
  })

  //array
  let [arr, setArr] = useState(["no moves"]);


  let updateblue=()=>{
  //   setMoves((prevMoves)=>
  //   {
  //  return {...prevMoves,blue:prevMoves.blue+1}
  // });
  
//for array
setArr((prevArr)=>
  {
  return [...prevArr,"blue is  move"];
  console.log(arr);
  }
);


//same for array ... use

};


 let updateyellow=()=>{
    console.log(`moves.yellow= ${moves.yellow}`);
    setMoves((prevMoves)=>
    {
   return {...prevMoves,yellow:prevMoves.yellow+1}
  });
};


  return (
    <div>
     <h1>Game begin</h1> 
     <p>{arr}</p>
      <div className="board">
        <p>
          blue moves={moves.blue}
        </p>
        <button style={{backgroundColor:"blue"}} onClick={updateblue}>+1</button>

         <p>
          yellow moves={moves.yellow}
        </p>
         
        <button style={{backgroundColor:"yellow"}}
        onClick={updateyellow}
        >+2</button>

        <p>
          green moves={moves.green}
        </p>
        <button style={{backgroundColor:"green"}}>+3</button>

         <p>
          red moves={moves.red}
        </p>
        <button style={{backgroundColor:"red"}}>+4</button>


      </div>
    </div>
  )
}

//state variable me objects ko create kar sakte hai and object to update karne ke liye spread(...) ko use krte hai kuki object direct updtae nhi  hota usko update karne ke liye copy pass krna pdti hai