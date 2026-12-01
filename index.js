// let body = document.getElementsByTagName('body');


// setInterval(() => {

//     let val1 = Math.floor(Math.random() * 256);
//     let val2 = Math.floor(Math.random() * 256);
//     let val3 = Math.floor(Math.random() * 256);

//     let newData = `rgb(${val1}, ${val2}, ${val3})`;

//     document.body.style.backgroundColor = newData;

//     console.log(newData);

// }, 1000);

// console.log("Step1")
// setTimeout(() => {
//     console.log('Step2')
// }, 3000)
// console.log("step3")



// console.log("Deepanshu");
// let promise1 = new Promise(function fun1(resolve, reject) {
//     reject("rejected");
// });
// promise1.then(
//     function success(result) {
//         console.log(result);
//     }
// ).catch(
//     function error(err) {
//         console.log(err);
//     }
// );
// console.log("promise end");


// function isData(item) {
//     let promise1 = new Promise(function (resolve, reject) {

//         setTimeout(function timer() {

//             if (item) {
//                 resolve("promise Resolve");
//             } else {
//                 reject("Data is empty");
//             }

//         }, 1000);

//     });

//     return promise1;
// }

// isData("abc")
//     .then(function success(result) {
//         console.log(result);
//     })
//     .catch(function error(err) {
//         console.log(err);
//     });


function searchFood(item) {
    console.log("place your order please ........")
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let data = `Ok We get your Order! Your order is ${item} please wait for few minutes`;

            resolve(data);
        }, 2000);

    });
}

function confirmFood(item, orderid) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve({ item, orderid });
        }, 2000);
    });
}

function paymentFood(payment) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(`Payment has been done ${payment}! Thank You`);
        }, 2000);
    });
}

let result = searchFood("Margrerta cheese pizza");

result
    .then((value) => {
        console.log(value);
        let data2 = Math.floor(Math.random() * 1000);
        return confirmFood("pizza", data2);
    })
    .then((value2) => {
        console.log(value2);
        return paymentFood('Rs 230')
    }).then((value3) => {
        console.log(value3)
    })
    .catch((error) => {
        console.log(error);
    });
