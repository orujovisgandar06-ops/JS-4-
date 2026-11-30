class Animal {
    constructor(name, age){
        if(name === ""){
            throw new Error("Имя не может быть пустым")
        }
        else if (age < 0){
            throw new Error("Возраст не может быть меньше 0")
        }

        this.name = name
        this.age = age

    }

    info(){
        return `🐾${this.name}, ${this.age} г.`
    }

    voice(){
        return "..."
    }

    speak(){
        return `${this.name}: ${this.voice()}`
    }
}

const animal = new Animal("Барсик", 3);
console.log(animal.info());
console.log(animal.voice());



class Cat extends Animal{
    voice(){
        return "Мяу";
    }
}

class Dog extends Animal{
    constructor(name, age, breed){
        super(name, age);
        this.breed = breed;
    }

    voice(){
        return "Гав";
    }

    info(){
        return `${super.info()}, ${this.breed}`;
    }
}

class Parrot extends Animal{
    constructor(name, age, word){
        super(name, age);
        this.word = word;
    }

    voice(){
        return `${this.word} ${this.word}`;
    }
}

const zoo = [
    new Cat("Барсик", 3),
    new Dog("Рекс", 5, "овчарка"),
    new Parrot("Кеша", 2, "Привет!")
];

for (const animal of zoo) {
    console.log(animal.speak());
}

try {
    const invalidAnimal = new Animal("", 3);
} 
catch (error) {
    console.log(`${error.message}`);
} 
finally {
    console.log("Проверка завершена");
}

class ZooError extends Error{
    constructor(message){
        super(message);
        this.name = 'ZooError'
    }

}

class Zoo{
    constructor(){
        this.animal = [];
    }
}




