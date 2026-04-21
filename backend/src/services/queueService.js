const { v4: uuidv4 } = require("uuid");

let queue = [];
let activeUsers = [];
let seatLocks=[];
let bookings =[];

const MAX_ACTIVE = 2;

function joinQueue(userId) {

  const alreadyInQueue=
         queue.find(u=>u.userId===userId) ||
         activeUsers.find(u=> u.userId === userId);
   
   if(alreadyInQueue){
    return { error: "User already in queue"};
   }      
  const token = uuidv4();

  const user = {
    token,
    userId,
    status: "WAITING"
  };

  queue.push(user);

  return {
    token,
    position: queue.length
  };
}

function processQueue() {
  while (activeUsers.length < MAX_ACTIVE && queue.length > 0) {
    const user = queue.shift();

    user.status = "ACTIVE";
    user.startTime = Date.now();
    user.expiryTime = Date.now() + 60000;

    activeUsers.push(user);
  }
}

function getStatus(token) {
  const inQueue = queue.find(u => u.token === token);

  if (inQueue) {
    return {
      status: "WAITING",
      position: queue.indexOf(inQueue) + 1
    };
  }

  const active = activeUsers.find(u => u.token === token);

  if (active) {
    return {
      status: "ACTIVE",
      timeLeft: Math.max(
        0,
        Math.floor((active.expiryTime - Date.now()) / 1000)
      )
    };
  }

  return { status: "NOT_FOUND" };
}

function removeExpiredUsers() {
  const now = Date.now();

  activeUsers = activeUsers.filter(user => {
    return user.expiryTime > now;
  });
}

function lockSeat(token,seatId){
  const active =activeUsers.find(u=> u.token===token);

  if(!active){
    return{error: "User not active"};
  }

  const userLock = seatLocks.find(l => l.token===token);
  if(userLock){
    return {error: "You already locked a seat"};
  }

  const alreadyLocked = seatLocks.find(s =>s.seatId  === seatId);

  if(alreadyLocked){
    return {error : "Seat already locked"};
  }

  const lock ={
    token,
    seatId,
    expiryTime: Date.now() + 6000
  };
  seatLocks.push(lock);

  return { message : "Seat locked" , seatId};
}

function removeExpiredLocks(){
  const now = Date.now();

  seatLocks = seatLocks.filter(lock => lock.expiryTime > now);
}

function createBooking(token,seatId){

  const existing = bookings.find(b => b.token === token);

  if(existing){
    return {error: "Booking already exists"};
  }
  const lock =seatLocks.find(
    l => l.token === token && l.seatId === seatId

  );

  if(!lock){
    return{error : "Seat not locked"};
  }

  const booking ={
    token,
    seatId,
    status : "PENDING"
  };
  
  bookings.push(booking);

  return { message : "Proceed to payment" , booking};

}

function confirmBooking( token , seatId){
  const booking = bookings.find(
    b => b.token === token && b.seatId === seatId
  );

  if(!booking){
    return { error : "Booking not found"};
  }

  booking.status = "CONFIRMED";

  seatLocks = seatLocks.filter(
    l => !(l.token === token && l.seat===seatId)
  );
  

  return{
    message: "Ticket booked successfully" ,
    booking
  };
}

function failBooking(token,seatId){
  const booking = bookings.find(
    b => b.token === token && b.seatId === seatId
  );

  if (!booking){
    return { error: "Booking not found" };
  }
   booking.status = "FAILED";

   seatLocks = seatLocks.filter(
    l => !(l.token === token && l.seatId===seatId)
   );

   return { message: "Payment failed, retry allowed" };
}

module.exports = {
  joinQueue,
  processQueue,
  getStatus,
  removeExpiredUsers,
  lockSeat,
  removeExpiredLocks,
  createBooking,
  confirmBooking,
  failBooking
};