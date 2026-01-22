import winston, { Logger } from 'winston';

const logLevel: string = process.env.LOG_LEVEL || 'info';

export const logger: Logger = winston.createLogger({
  level: logLevel,
  format: winston.format.combine(
    winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    winston.format.errors({ stack: true }),
    winston.format.json()
  ),
  defaultMeta: { service: 'edualgeria-standards-api' },
  transports: [
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.printf(
          ({ level, message, timestamp, ...meta }): string => {
            const metaString: string = Object.keys(meta).length
              ? JSON.stringify(meta)
              : '';
            return `${timestamp} [${level}] ${message} ${metaString}`;
          }
        )
      ),
    }),
    new winston.transports.File({
      filename: 'logs/error.log',
      level: 'error',
    }),
    new winston.transports.File({
      filename: 'logs/combined.log',
    }),
  ],
});
