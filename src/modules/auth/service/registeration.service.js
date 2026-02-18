

export const signup = (req,res,next) =>{
    try{
        return res.status(200).json({message:"hhh"})
    }catch(error){
        return res.status(404).json({message:"error"})

    }
}