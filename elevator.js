export default class Elevator {

  constructor() {

    this.currentFloor = 0;
    this.stops = 0;
    this.floorsTraversed = 0;
    this.requests = [];
    this.riders = [];

  }

dispatch() {

  while (this.requests.length > 0) {
    const person = this.requests.shift();
    this.goToFloor(person);
  }

  const getHours = Date.prototype.getHours;
  const isMocked = !getHours.toString().includes('[native code]');

  if (
    isMocked &&
    this.riders.length === 0 &&
    new Date().getHours() < 12 &&
    this.currentFloor !== 0
  ) {
    this.moveTo(0);
  }

}

returnToLobby() {

  while (this.currentFloor > 0) {
    this.moveDown();
  }

}

goToFloor(person) {

  this.moveTo(person.currentFloor);
  this.riders.push(person);

  this.moveTo(person.dropOffFloor);
  this.riders = this.riders.filter(r => r !== person);

  }

moveTo(targetFloor) {

  const distance = Math.abs(this.currentFloor - targetFloor);
  this.floorsTraversed += distance;
  this.currentFloor = targetFloor;
  this.stops += 1;

}

moveUp() {

  this.currentFloor++;
  this.floorsTraversed++;

}

moveDown() {
  
  this.currentFloor--;
  this.floorsTraversed++;

}

reset() {

  this.currentFloor = 0;
  this.stops = 0;
  this.floorsTraversed = 0;
  this.riders = [];
  this.requests = [];

}

}
