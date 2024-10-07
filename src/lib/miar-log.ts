class MiarLog {
    error(log: string) {
        console.log(`Error - ${log}`);
    }
    errorWithData(log: string, data: { [k: string]: any }) {
        console.log(`Error - ${log}`);
        console.log(data);
    }
    info(log: string) {
        console.log(`Info - ${log}`);
    }
    infoWithData(log: string, data: { [k: string]: any }) {
        console.log(`Info - ${log}`);
        console.log(data);
    }
    warning(log: string) {
        console.log(`Warning - ${log}`);
    }
}

export default new MiarLog();