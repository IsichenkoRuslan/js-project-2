let Start = Number(prompt('Enter Start: '));
let Stop = Number(prompt('Enter Stop: '));
let sum = 0
let mnozh = 1

if (Start > Stop){
    alert("Start is more than stop - switching numbers")
    for (let i = Stop; i < Start+1; i++) {
    console.log(i);
    sum += i
    mnozh *=i
    }
    console.log("suma " + sum);
    console.log("dobutok " + mnozh);
}
else {
    alert("Done!!!")
    for (let i = Start; i < Stop+1; i++) {
    console.log(i);
    sum += i
    mnozh *= i
    }
    console.log("suma " + sum);
    console.log("dobutok " + mnozh);
}