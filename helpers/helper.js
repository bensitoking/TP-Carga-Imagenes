import fs from 'fs';

class LogHelper {
    constructor() {
        this.filePath               = process.env.LOG_FILE_PATH || './logs/'; 
        this.fileName               = process.env.LOG_FILE_NAME || 'app'; 
        this.logToFileEnabled       = (process.env.LOG_TO_FILE_ENABLED && process.env.LOG_TO_FILE_ENABLED.toLowerCase() === 'true');
        this.logToConsoleEnabled    = (process.env.LOG_TO_CONSOLE_ENABLED && process.env.LOG_TO_CONSOLE_ENABLED.toLowerCase() === 'true');
    }

    logError = (errorObject) => {
        const formattedError = this.formatError(errorObject);
        const fullFileName   = this.getFullFileName();

        if (this.logToFileEnabled) {
            fs.appendFile(fullFileName, formattedError + '\n', (err) => {
                if (err) {
                    console.error('LogHelper: Error al escribir en el archivo de registro:', err);
                }
            });
        }

        if (this.logToConsoleEnabled) {
            console.log(formattedError)
        }
    }

    formatError = (errorObject) => {
        const timestamp = new Date().toISOString();

        let formattedError = `${timestamp}: ${errorObject.name} - ${errorObject.message}\n`;
        formattedError += `Stack Trace:\n${errorObject.stack}\n`;

        return formattedError;
    }

    getFullFileName = () => {
        let returnValue = this.filePath; 
        let onlyFileName;
        if (this.fileName === "") {
            onlyFileName = `${this.getCurrentDate()}.log`;
        } else {
            onlyFileName = `${this.getCurrentDate()}-${this.fileName}`;
        }
        returnValue = `${this.filePath}${onlyFileName}`;
        return returnValue;
    }

    getCurrentDate = () => {
        const returnValue = new Date().toISOString().slice(0, 10); 
    }
}

export default new LogHelper();
