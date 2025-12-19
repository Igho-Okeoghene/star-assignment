// - named export
export function range(start, end, step = 1) {
  const output = []
  let i;
  //  implement a range function
  //if step = 0, throw error
  if (step === 0) {
    throw new Error("Step cannot be 0")
  }
  //if only start is defined
  else if(end == undefined){
    end = start;
    start = 0;
    for(i = start; i < end; i+= step ){
      output.push(i);
    }
  }else {
    for(i = start; i < end; i+= step ){
      output.push(i);
    }
  }
  return output
}

range(10) // start-0 , end-10 [0,1,2,3,4,5,6,7,8,9]

range(2, 10) // start-2, end-10

range(0, 10, 2) // start- , end-10, step- 2 [0, 2, 4, 6, 8]
range(5) // [0, 1, 2, 3, 4]
