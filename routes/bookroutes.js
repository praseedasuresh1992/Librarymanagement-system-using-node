const express=require("express")
const router=express.Router()

const bookcontroller=require("../controller/bookcontroller")

router.get("/getBooks",bookcontroller.getbooks)
router.get("/getBooksById/:id",bookcontroller.getbooksbyId)
router.post("/addbook",bookcontroller.addbook)
router.put("/updatebook/:id",bookcontroller.putbook)
router.patch("/updatepartiallybook/:id",bookcontroller.patchbook)
router.delete("/deletebook/:id",bookcontroller.deletebook)


module.exports=router