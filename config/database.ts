import process from "node:process";
import { readFileSync } from "node:fs";

export const databaseConfig = {
    get sit() {
        const caCertPath = process.env['AIVEN_CA_CERT_PATH'];
        if (!caCertPath) {
            throw new Error('Set AIVEN_CA_CERT_PATH to the SIT database CA certificate path.');
        }

        return {
            port: 17395,
            user: 'avnadmin',
            password: process.env['AIVEN_DB_PASSWORD'],
            database: 'defaultdb',
            ssl: {
                ca: readFileSync(caCertPath),
                rejectUnauthorized: true,
            },
        };
    },
    uat: {
        host: 'localhost',
        port: 3306,
        user: 'root',
        password: '',
        database: 'hotelwebapp',
    },
};