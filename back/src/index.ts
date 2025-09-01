import { AppDataSource } from "./config/data-source";
import { PORT } from "./config/envs";
import server from "./server";
import "reflect-metadata";

AppDataSource.initialize().then(() => {
    server.listen(PORT, () => {
        console.info(`server listening on port http://localhost:${PORT}`);
    });
});


