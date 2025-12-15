


let person = {
    name: 'Mario',
    age: 23,
    isActive: true,
    hobbies: ['soccer', 'baseball'],
    toString(){
        let objectString = this.name +' '+this.age + ' '+this.hobbies;
        console.log(objectString);
    }
};


// person.toString();

let car ={
    brand: 'Cooper',
    model: 'Mini Cooper',
    year: 2002
};

let smartTv ={
    size: '55',
    brand: 'Samsung',
    isNew: true
};

let youTubeVideo ={
    title: 'Programación 101',
    likes: 15,
    comments: 3
};

console.log(car);
console.log(smartTv);
console.log(youTubeVideo);