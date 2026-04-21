const express = require("express");
const router = express.Router();

const queueService = require("../services/queueService");

router.post("/join" , (req,res) =>{
    const {userId} = req.body;

    const data = queueService.joinQueue(userId);

    res.json(data);
});

router.post("/lock" , (req,res) =>{
    const {token  , seatId } = req.body;
    
    const result = queueService.lockSeat(token,seatId);
     
    res.json(result);

});

router.post("/book" , (req,res) =>{
    const {token , seatId } = req.body;
    const result = queueService.createBooking(token , seatId);
    res.json(result);
});

router.post("/payment/success" , (req,res) => {
    const { token , seatId } =req.body;
    const result = queueService.confirmBooking(token ,seatId);
    res.json(result);


});

router.post("/payment/fail" , (req,res) =>{
    const {token , seatId }  =req.body;
    const result = queueService.failBooking(token,seatId);
    res.json(result);
});


router.get("/status/:token" , (req,res) => {
    const {token} =req.params;

    const status = queueService.getStatus(token);

    res.json(status);
});

module.exports = router;