

function smallName(strArr){
    let small = strArr[0].length;
    for(const name of strArr){
        if(name.length < small){
            small = name;
        }
    }
    return small;
}

const stringArr = ['Rahim', 'Roni', 'Rohima', 'Rosen', 'Rohiga'];
const smallestName = smallName(stringArr);
console.log("The smallest name is ", smallestName);