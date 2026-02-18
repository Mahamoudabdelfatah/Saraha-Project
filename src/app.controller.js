import authController from "./modules/auth/auth.controller.js"


const bootstrap = (app,express) =>{


    app.use(express.json())
    
    app.get("/" , (req,res,next)=>{
        return res.status(200).json({message:"Hello Page!"})
    })


    // ==========================================



    app.use("/auth" ,authController )







    // ==========================================




    // Not Found Page
    app.use((req,res,next)=>{
        return res.status(404).json({message:"In-valid Routing"})
    })


}

export default bootstrap;
