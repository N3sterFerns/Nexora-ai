import 'dotenv/config.js';
import app from './src/app.js';
import connectDB from './src/config/dbConnect.js';
import { testAi } from './src/services/ai.service.js';

const PORT = process.env.PORT || 3000;


connectDB().then(()=>{
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

}).catch((err)=>{
    console.log(err)
})

