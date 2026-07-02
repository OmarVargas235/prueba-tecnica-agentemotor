import app from "./src/app";
import { env } from "./src/config/env";

app.listen(env.PORT, () => {
    // eslint-disable-next-line no-console
    console.log(`🚀 Server running on http://localhost:${env.PORT}`);
});
