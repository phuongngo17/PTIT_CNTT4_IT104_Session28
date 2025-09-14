function getDataFromAPI1() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("lấy dữ liệu từ API1 tải lên giao diện thành công");

            resolve();
        }, 1000);
    })
}
function getDataFromAPI2() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("lấy dữ liệu từ API2 tải lên giao diện thành công");

            resolve();
        }, 1000);
    })
}
function getDataFromAPI3() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("lấy dữ liệu từ API3 tải lên giao diện thành công");

            resolve();
        }, 1000);
    })
}
function runAllTask() {
    getDataFromAPI1().then(() => {
        getDataFromAPI2().then(() => {
            getDataFromAPI3().then(() => {
                console.log("tất cả các task đã hoàn thành");

            })
                .catch((error) => {
                    console.log("lỗi", error);

                })
        })
    })
}
runAllTask();