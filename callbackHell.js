function getDataFromAPI1(callback) {
    setTimeout(() => {
        console.log("lấy data API1 thành công");
        callback();
    }, 1000);
}
function getDataFromAPI2(callback) {
    setTimeout(() => {
        console.log("lấy data API2 thành công");
        callback();
    }, 1000);
}
function getDataFromAPI3(callback) {
    setTimeout(() => {
        console.log("lấy API3 thành công");
        console.log("tất cả dữ liệu lấy trên sever thành công"); 
    }, 1000);
}
function runAllTask() {
    getDataFromAPI1(() => {
        getDataFromAPI2(() => {
            getDataFromAPI3()
        })
    })
}
runAllTask();