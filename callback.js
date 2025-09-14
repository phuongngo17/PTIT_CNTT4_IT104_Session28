function addForm(callback) {
    let phoneNumber;
    console.log("ánh gọi cho duy xin số đt của nhung");
    console.log("duy đợi tí mình tìm số");
    setTimeout(() => {
        console.log("tìm thấy số rùi");
        phoneNumber = 9429378;
        callback(phoneNumber);
    },3000);
    
}
function processPhoneNumber(sdt) {
    console.log(`anhs gọi cho mình theo số: ${sdt}`);
    
}
addForm(processPhoneNumber);