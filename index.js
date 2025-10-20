import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import morgan from 'morgan';
import compression from 'compression';
import hpp from 'hpp';
import 'dotenv/config.js';
import router from './routes/index.js';
import corsOptions from './config/corsOptions.js';
import { errorHandler, notFoundHandler } from './middlewares/errorMiddleware.js';
import requestLogger from "./middlewares/requestLogger.js";
import logger from "./utils/logger.js";

const PORT = process.env.PORT;

const app = express();

// ------------------ Security Middlewares ------------------
app.disable('x-powered-by');               // Hide Express version
app.use(helmet());
app.use(hpp());
app.set("trust proxy", process.env.TRUST_PROXY);


// ------------------ Performance ------------------
app.use(compression());  

// ------------------ CORS ------------------
app.use(cors(corsOptions));

// ------------------ Request Logging ------------------
app.use(requestLogger);

// ------------------ Logging ------------------
app.use(morgan('common'));

// ------------------ Body Parsers ------------------
app.use(express.json({ limit : process.env.JSON_LIMIT, strict : true, type: 'application/json'}));
app.use(express.urlencoded({ extended : true, limit : process.env.URLENCODE_LIMIT, parameterLimit : 1000}));

// ------------------ Routes ------------------
app.use(router);

// ------------------ Error Handling ------------------
app.use(notFoundHandler);             // 404
app.use(errorHandler);                // General error handling

// ------------------ Start Server ------------------
app.listen(PORT, () => {
  logger.info(`🚀 Server running on PORT: ${PORT}`);
});