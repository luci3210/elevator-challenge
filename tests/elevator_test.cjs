require('babel-core/register')({
  ignore: /node_modules\/(?!ProjectB)/
});

const assert = require('chai').assert;
const Elevator = require('../elevator').default;
const Person = require('../person').default

describe('Elevator', function() {
  let elevator;

  beforeEach(function() {
    elevator = new Elevator();
    elevator.reset();
  });

it('level 1 : pick up a person and drop them off on the requested floor', () => {
  
  const person = new Person('Brittany', 2, 5)

    elevator.requests.push(person)
    elevator.goToFloor(person)

    assert.equal(elevator.currentFloor, 5)
    assert.equal(elevator.riders.length, 0)

})

it('level 2 : person A goes up & total number of stops and floors the elevator traversed', () => {

  const person = new Person('Person A', 2, 5)

    elevator.requests.push(person)
    elevator.goToFloor(person)

    assert.equal(elevator.currentFloor, 5)
    assert.equal(elevator.stops, 2) 
    assert.equal(elevator.floorsTraversed, 5)  

})

it('level 2 : person A goes down & total number of stops and floors the elevator traversed', () => {

  const person = new Person('Person A', 5, 2)

    elevator.currentFloor = 0
    elevator.requests.push(person)
    elevator.goToFloor(person)

    assert.equal(elevator.currentFloor, 2)
    assert.equal(elevator.stops, 2)    
    assert.equal(elevator.floorsTraversed, 8)  

})

it('level 3 : track total floors and stops for an upward trip', function() {
  
  const person = new Person('Alice', 2, 5);

    elevator.requests.push(person);

    elevator.dispatch();
    assert.equal(elevator.floorsTraversed, 5);
    assert.equal(elevator.stops, 2);
    assert.equal(elevator.riders.length, 0);
    assert.equal(elevator.requests.length, 0);
});

it('level 3 : track total floors and stops for a downward trip', function() {

  const person = new Person('Bob', 5, 1);
    elevator.requests.push(person);

    elevator.dispatch();
    assert.equal(elevator.floorsTraversed, 9);
    assert.equal(elevator.stops, 2);
    assert.equal(elevator.riders.length, 0);
    assert.equal(elevator.requests.length, 0);
    
});

it('level 3 : track total floors and stops for multiple trips', function() {
  
  const personA = new Person('Alice', 2, 5);
  const personB = new Person('Bob', 4, 1);
    elevator.requests.push(personA, personB);
    elevator.dispatch();
    // 0 → 2 pickup alice = 2 floors, stop 1
    // 2 → 5 drop-off alice = 3 floors, stop 2
    // 5 → 4 pickup nob = 1 floor, stop 3
    // 4 → 1 drop-off nob = 3 floors, stop 4
    assert.equal(elevator.floorsTraversed, 9);
    assert.equal(elevator.stops, 4);
    assert.equal(elevator.riders.length, 0);
    assert.equal(elevator.requests.length, 0);

});

it('level 4 : pick up and drop off multiple people in order of requests', () => {
  
  const bob = new Person('Bob', 3, 9)
  const sue = new Person('Sue', 6, 2)

    elevator.requests.push(bob)
    elevator.requests.push(sue)

    elevator.dispatch()

    assert.equal(elevator.currentFloor, 2)
    assert.equal(elevator.stops, 4) 
    assert.equal(elevator.floorsTraversed, 16) 
    assert.equal(elevator.riders.length, 0) 

})

it('level 5 : Person A goes up, Person B goes up', () => {

  const personA = new Person('A', 2, 5);
  const personB = new Person('B', 3, 6);

    elevator.requests.push(personA, personB);

    elevator.dispatch();

    assert.equal(elevator.floorsTraversed, 10);
    assert.equal(elevator.stops, 4);
    assert.equal(elevator.requests.length, 0);
    assert.equal(elevator.riders.length, 0);

});

it('Level 5 : Person A goes up, Person B goes down', () => {

  const personA = new Person('A', 2, 5);
  const personB = new Person('B', 6, 3);

    elevator.requests.push(personA, personB);

    elevator.dispatch();

    assert.equal(elevator.floorsTraversed, 9);
    assert.equal(elevator.stops, 4);
    assert.equal(elevator.requests.length, 0);
    assert.equal(elevator.riders.length, 0);

});

it('level 5 : person A goes down, person B goes up', () => {

  const personA = new Person('A', 5, 2);
  const personB = new Person('B', 3, 6);

    elevator.requests.push(personA, personB);
    elevator.dispatch();

    assert.equal(elevator.floorsTraversed, 12);
    assert.equal(elevator.stops, 4);
    assert.equal(elevator.currentFloor, 6);// last drop-off
    assert.equal(elevator.requests.length, 0);
    assert.equal(elevator.riders.length, 0);

});


it('level 5 : person A goes down, person B goes down', () => {

  const personA = new Person('A', 5, 2);
  const personB = new Person('B', 6, 3);

    elevator.requests.push(personA, personB);

    elevator.dispatch();

    assert.equal(elevator.floorsTraversed, 15);
    assert.equal(elevator.stops, 4);
    assert.equal(elevator.requests.length, 0);
    assert.equal(elevator.riders.length, 0);

});

  it('level 6 : return to floor 0 or lobby if no riders and time is before 12PM', function() {

  const realGetHours = Date.prototype.getHours;
    Date.prototype.getHours = () => 10; // 10AM

  const person = new Person('Alice', 2, 4);
    elevator.requests.push(person);

    elevator.dispatch();

    assert.equal(elevator.currentFloor, 0); //back to lobby
    assert.equal(elevator.riders.length, 0);
    assert.equal(elevator.requests.length, 0);
    
    // back date
    Date.prototype.getHours = realGetHours;
    
});

  it('level 6 : stay on last drop-off floor if no riders and time is after 12PM', function() {

    const realGetHours = Date.prototype.getHours;
      Date.prototype.getHours = () => 15; // 3PM

    const person = new Person('Bob', 1, 5);
      elevator.requests.push(person);

      elevator.dispatch();

      assert.equal(elevator.currentFloor, 5);
      assert.equal(elevator.riders.length, 0);
      assert.equal(elevator.requests.length, 0);

      // back date
      Date.prototype.getHours = realGetHours;
  });

});
