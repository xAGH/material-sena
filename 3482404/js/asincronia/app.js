function asincronia() {
    setTimeout(() => console.log(3), 0)
    console.log(1);
    console.log(2);
    console.log(4);

    const promesa = new Promise((resolve, reject) => {
        setTimeout(() => {
            const num = Math.random();

            if (num > 0.5) {
                resolve("El número es mayor a 5");
            } else {
                reject("EL número es menor a 5")
            }
        }, 1500)
    })

    promesa
        .then((data) => {
            console.log(data)
        })
        .catch((reason) => {
            console.log(reason)
        })
}

// asincronia()

// const res = fetch("https://jsonplaceholder.typicode.com/photos");
// res
//     .then((data) => {
//         const body = data.json() // Serialización
//         body.then((json) => {
//             console.log(json)
//             // (() => {
//             //     () => {
//             //         () => {
//             //             // Callback Hell
//             //         }
//             //     }
//             // })
//         })
//     })
//     .catch((err) => {
//         console.error(err)
//     })

async function getPhotos() {
    try {
        const res = await fetch("https://khsjkd.typicode.com/photos");

        if (res.ok) {
            const body = await res.json();
        }

    }
    catch (e) {
        console.log("Error haciendo la petición")
    }
}

// async / await

getPhotos()