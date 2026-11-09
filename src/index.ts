import "@/lib/setupEnv";
import app from "@/app";

app.listen(process.env.PORT, () => { // Start app
    console.log(`Backend is running on port ${process.env.PORT}`);
});
