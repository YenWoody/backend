import * as winston from 'winston';

const isAppLog = winston.format((info: any) => {
  // chỉ giữ log có context KHÔNG thuộc core NestJS
  const ignoredContexts = [
    'NestFactory',
    'InstanceLoader',
    'RoutesResolver',
    'RouterExplorer',
    'NestApplication',
  ];

  if (ignoredContexts.includes(info.context)) {
    return false;
  }

  return info as winston.Logform.TransformableInfo;
});
export const winstonConfig: winston.LoggerOptions = {
  level: 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    winston.format.json(),
  ),
  transports: [
    // 👉 LOG DO BẠN TẠO
    new winston.transports.File({
      filename: 'logs/app.log',
      format: winston.format.combine(isAppLog()),
    }),

    // 👉 LOG HỆ THỐNG
    new winston.transports.File({
      filename: 'logs/system.log',
    }),

    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.simple(),
      ),
    }),
  ],
};
