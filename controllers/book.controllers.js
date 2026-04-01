export const Getallitems=(req,res) =>{
       

    const {min,searching}=req.body;
    const filtering={ };
     if(searching){

     if (search) {
    filter.$or = [
      { name: { $regex: search, $options: "i" } },
      { description: { $regex: search, $options: "i" } },
    ];
  
     }
    res.status(200).send({

        
    })





     }
    
}