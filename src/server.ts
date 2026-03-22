import app from "./app";
import "dotenv/config";

const bootstrap = () => {
  try {
    app.listen(process.env.PORT, () => {
      console.log(`server is running on: http://localhost:${process.env.PORT}`);
    });
  } catch (error) {
    console.log("Failed to start server", error);
  }
};

bootstrap();
