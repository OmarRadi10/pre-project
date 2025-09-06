// this code copyright @OmarRady -- 36

require("dotenv").config();
const app = require("./server");
const { connectDB } = require("./config/mongo.js");

async function bootstrap() {
  try {
    await connectDB();
    console.log('Connected to MongoDB');
    
    app.listen(process.env.PORT, () => {
      console.log(`Server is running on port ${process.env.PORT}`);
    });
  } catch (error) {
    console.error("Error starting the server:", error);
  }
}

bootstrap();